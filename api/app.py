from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)

# PostgreSQL connection
def get_db_connection():
    return psycopg2.connect(
        host="localhost",
        database="onusers",
        user="postgres",
        password="123"
    )

@app.route('/add_user', methods=['POST'])
def add_user():
    data = request.get_json()
    username = data['name']

    conn = get_db_connection()

    cur = conn.cursor()
    cur.execute(
        "INSERT INTO on_persons (name) VALUES (%s) RETURNING sno",
        (username,)
    )
    new_id = cur.fetchone()[0]

    conn.commit()
    cur.close()

    return jsonify({"id": new_id, "message": "User added successfully"})





if __name__ == "__main__":
    app.run(debug=True)