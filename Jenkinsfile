pipeline {
    agent any

    parameters {
        booleanParam(
            name: 'DEPLOY_WITH_DOCKER',
            defaultValue: false,
            description: 'Select this only when Docker is installed and running on the Jenkins agent.'
        )
    }

    environment {
        DB_USERNAME = 'shopease'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build with Maven') {
            steps {
                dir('backend') {
                    sh 'mvn -B clean package'
                }
            }
        }

        stage('Archive JAR') {
            steps {
                archiveArtifacts artifacts: 'backend/target/*.jar', fingerprint: true
            }
        }

        stage('Docker Compose Validate') {
            when {
                expression { params.DEPLOY_WITH_DOCKER }
            }
            steps {
                sh 'docker compose config --quiet'
            }
        }

        stage('Build and Deploy with Docker') {
            when {
                expression { params.DEPLOY_WITH_DOCKER }
            }
            steps {
                withCredentials([
                    string(credentialsId: 'mysql-root-password', variable: 'MYSQL_ROOT_PASSWORD'),
                    string(credentialsId: 'mysql-db-password', variable: 'DB_PASSWORD')
                ]) {
                    sh 'docker compose up -d --build'
                }
            }
        }

        stage('Check Docker Containers') {
            when {
                expression { params.DEPLOY_WITH_DOCKER }
            }
            steps {
                sh 'docker compose ps'
            }
        }
    }

    post {
        always {
            junit testResults: 'backend/target/surefire-reports/*.xml', allowEmptyResults: true
        }
    }
}
