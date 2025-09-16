pipeline {
  agent any
  environment {
    // Set up Jenkins credentials (replace ids with yours)
    DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds') // expects username/password secret
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build image') {
      steps {
        sh 'docker build -t $DOCKERHUB_CREDENTIALS_USR/wordcount:latest .'
      }
    }
    stage('Push image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKERHUB_USER', passwordVariable: 'DOCKERHUB_PASS')]) {
          sh '''
            echo "$DOCKERHUB_PASS" | docker login -u "$DOCKERHUB_USER" --password-stdin
            docker push $DOCKERHUB_USER/wordcount:latest
          '''
        }
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploy step: run kubectl apply / use AWS CLI / Terraform as needed (configure credentials first)'
      }
    }
  }
}