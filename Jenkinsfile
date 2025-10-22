pipeline {
  agent any
  environment {
    IMAGE = "jenkins-demo:${env.BUILD_NUMBER}"
  }
  stages {
    stage('Checkout') {
      steps {
        git url: 'https://github.com/<your-username>/jenkins-demo.git', branch: 'main'
      }
    }
    stage('Build') {
      steps {
        echo "Building Docker image ${IMAGE}"
        sh "docker build -t ${IMAGE} ."
      }
    }
    stage('Test') {
      steps {
        echo "Running tests inside container"
        sh "docker run --rm ${IMAGE} npm test"
      }
    }
    stage('Deploy') {
      steps {
        echo "Stopping old container (if any) and running new one"
        sh '''
          docker rm -f demo-app || true
          docker run -d --name demo-app -p 3000:3000 ${IMAGE}
        '''
      }
    }
  }
  post {
    always {
      echo "Build finished: ${currentBuild.currentResult}"
    }
  }
}
