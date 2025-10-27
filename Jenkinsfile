pipeline {
  agent any

  environment {
    IMAGE_NAME = "pes1ug23cs835/jenkins-demo"   // change this to your Docker Hub repo
    IMAGE_TAG = "${env.BUILD_NUMBER}"
  }

  stages {
    stage('Checkout') {
      steps {
        echo 'Checking out code...'
        checkout scm
      }
    }

    stage('Build Docker Image') {
      steps {
        echo 'Building Docker image...'
        sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
      }
    }

    stage('Run Tests') {
      steps {
        echo 'Running unit tests inside container...'
        script {
          sh "docker run -d --name test_container -p 3000:3000 ${IMAGE_NAME}:${IMAGE_TAG}"
          sh "sleep 2"
          sh "docker exec test_container sh -c 'cd /usr/src/app && npm test'"
          sh "docker stop test_container"
          sh "docker rm test_container"
        }
      }
    }

    stage('Push Image') {
      when {
        expression { return env.BRANCH_NAME == null || env.BRANCH_NAME == 'main' || env.BRANCH_NAME == 'master' }
      }
      steps {
        echo 'Pushing image to Docker Hub...'
        withCredentials([usernamePassword(credentialsId: 'DOCKERHUB', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh "echo \$DH_PASS | docker login -u \$DH_USER --password-stdin"
          sh "docker tag ${IMAGE_NAME}:${IMAGE_TAG} ${IMAGE_NAME}:latest"
          sh "docker push ${IMAGE_NAME}:${IMAGE_TAG}"
          sh "docker push ${IMAGE_NAME}:latest"
        }
      }
    }

    stage('Deploy') {
      steps {
        echo 'Deploying latest container...'
        script {
          sh "docker ps -q --filter 'name=jenkins_demo_app' | xargs -r docker stop || true"
          sh "docker rm -f jenkins_demo_app || true"
          sh "docker run -d --name jenkins_demo_app -p 8080:3000 ${IMAGE_NAME}:${IMAGE_TAG}"
        }
      }
    }
  }

  post {
    success {
      echo "✅ Pipeline completed successfully!"
    }
    failure {
      echo "❌ Pipeline failed. Check Jenkins logs."
    }
    always {
      cleanWs()
    }
  }
}
