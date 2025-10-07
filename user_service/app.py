from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

users = [
    {"id": 1, "name": "Alice"},
    {"id": 2, "name": "Bob"}
]

# READ
@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users)

# CREATE
@app.route('/users', methods=['POST'])
def create_user():
    data = request.get_json()
    if not data or 'name' not in data:
        return jsonify({"error": "Name is required"}), 400
    new_id = max(u['id'] for u in users) + 1 if users else 1
    user = {"id": new_id, "name": data['name']}
    users.append(user)
    return jsonify(user), 201

# UPDATE
@app.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    data = request.get_json()
    for u in users:
        if u['id'] == user_id:
            u['name'] = data.get('name', u['name'])
            return jsonify(u)
    return jsonify({"error": "User not found"}), 404

# DELETE
@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    users = [u for u in users if u['id'] != user_id]
    return jsonify({"message": "Deleted"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)
