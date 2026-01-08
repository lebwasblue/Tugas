from flask import Flask, render_template
app = Flask(__name__)

@app.route("/projects")
def projects():
    return render_template("projects.html")

@app.route("/home")
def home():
    return render_template("home.html")

@app.route("/portofolio")
def portofolio():
    return render_template("portofolio.html")

@app.route("/")
def base():
    return render_template("base.html")

if __name__ == "__main__":
    app.run(debug=True)