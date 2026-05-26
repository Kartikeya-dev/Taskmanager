from flask_cors import CORS
from flask import jsonify,request,Flask
import mysql.connector
import os


app=Flask(__name__)
CORS(app)

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        port=3000,
        user="root",
        password="root",
        database="tasks"
    )

@app.route('/api/signin',methods=['GET','POST'])
def signup():
    data=request.get_json()
    email=data.get('email')
    password=data.get('password')
    conn=get_connection()
    cursor=conn.cursor(dictionary=True)
    cursor.execute("Select *from users where email=%s",[email])
    result=cursor.fetchone()
    if(result['email']==email):
        print("user exists")
        if(result['pass']==password):
            print("Signup successful")
            return jsonify({
                "message":"Login successful",
                "user_id":result['id'],
                "user_name":result['email']
            })
        
@app.route("/api/tasks/<int:task_id>/complete", methods=["PATCH"])
def complete_task(task_id):
    conn   = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE tasks SET status = 'Completed' WHERE id = %s",
        (task_id,),
    )
    conn.commit()
    affected = cursor.rowcount
    cursor.close()
    conn.close()

    if affected == 0:
        return jsonify({"error": "Task not found"})

    return jsonify({"message": f"Task {task_id} marked as Completed"})





if(__name__)=="__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)