pipeline {
    agent any

    environment {
        APP_NAME = 'ecommerce-catalog'
        NODE_VERSION = '18'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Kodlar alınıyor...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Bağımlılıklar yükleniyor...'
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'

            }
        }

        stage('Test') {
            steps {
                echo 'Testler çalıştırılıyor...'
                sh 'npm test'
            }
        }
        stage('Build Success') {
            steps {
                echo 'Tüm testler geçti!'
                echo "${APP_NAME} başarıyla build edildi!"
                echo "Build tarihi: ${new Date()}"
                echo 'Webhook ile tetiklendi!'
            }
        }
    }

    post {
        success {
            echo 'Pipeline başarıyla tamamlandı!'
        }
        failure {
            echo 'Pipeline başarısız! Logları kontrol et.'
        }
        always {
            echo 'Pipeline tamamlandı, durum: ${currentBuild.result}'
        }
    }
}