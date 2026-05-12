import os

class Config:
    # SQLAlchemy configurations
    SQLALCHEMY_DATABASE_URI = 'mysql+pymysql://root:princess2143@localhost/internship_tracker'
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Flask-Mail configurations
    MAIL_SERVER = 'smtp.gmail.com'
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    MAIL_USE_SSL = False
    MAIL_USERNAME = os.getenv('MAIL_USERNAME', 'nurulizzatihayat@gmail.com')
    MAIL_PASSWORD = os.getenv('MAIL_PASSWORD', 'dail hffe jjpq twpy')
    MAIL_DEFAULT_SENDER = ('Nurul Izzati', 'nurulizzatihayat@gmail.com')