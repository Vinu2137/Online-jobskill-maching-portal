from flask import Flask, render_template, request, redirect
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Vinu@2137",
    database="project"
)
cursor = db.cursor()

@app.route('/')
def main():
    return render_template('main.html')

@app.route('/signup', methods=['GET','POST'])
def signup():
    if request.method == 'POST':
        role = request.form['role']
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']

        if role == 'student':
            sql = "INSERT INTO student (username,email,password) VALUES (%s,%s,%s)"
        else:
            sql = "INSERT INTO recruiter (username,email,password) VALUES (%s,%s,%s)"

        cursor.execute(sql,(username,email,password))
        db.commit()
        return redirect('/login')

    return render_template('signup.html')

@app.route('/login', methods=['GET','POST'])
def login():
    if request.method == 'POST':
        role = request.form['role']
        return redirect(f'/{role}/dashboard')

    return render_template('login.html')

@app.route('/student/dashboard')
def student_dashboard():
    return render_template('student_dashboard.html')

@app.route('/recruiter/dashboard')
def recruiter_dashboard():
    return render_template('recruiter_dashboard.html')

if __name__ == '__main__':
    app.run(debug=True)
