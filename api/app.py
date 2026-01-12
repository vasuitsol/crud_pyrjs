from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)
CORS(app)  # 👈 allow requests from React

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

    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute(
        """
        INSERT INTO on_persons (name, email, password)
        VALUES (%s, %s, %s)
        RETURNING sno
        """,
        (name, email, password)
    )

    new_id = cur.fetchone()[0]
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "id": new_id,
        "message": "User added successfully"
    })

if __name__ == "__main__":
    app.run(debug=True)
