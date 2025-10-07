from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

orders = [
    {"order_id": 101, "user_id": 1, "item": "Laptop"},
    {"order_id": 102, "user_id": 2, "item": "Book"}
]

# READ
@app.route('/orders', methods=['GET'])
def get_orders():
    return jsonify(orders)

# CREATE
@app.route('/orders', methods=['POST'])
def create_order():
    data = request.get_json()
    if not data or 'user_id' not in data or 'item' not in data:
        return jsonify({"error": "user_id and item are required"}), 400
    new_id = max(o['order_id'] for o in orders) + 1 if orders else 101
    order = {"order_id": new_id, "user_id": data['user_id'], "item": data['item']}
    orders.append(order)
    return jsonify(order), 201

# UPDATE
@app.route('/orders/<int:order_id>', methods=['PUT'])
def update_order(order_id):
    data = request.get_json()
    for o in orders:
        if o['order_id'] == order_id:
            o['user_id'] = data.get('user_id', o['user_id'])
            o['item'] = data.get('item', o['item'])
            return jsonify(o)
    return jsonify({"error": "Order not found"}), 404

# DELETE
@app.route('/orders/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    global orders
    orders = [o for o in orders if o['order_id'] != order_id]
    return jsonify({"message": "Deleted"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002)
