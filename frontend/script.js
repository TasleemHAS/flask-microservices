const userBtn = document.getElementById('loadUsers');
const orderBtn = document.getElementById('loadOrders');

const usersTable = document.getElementById('usersTable');
const usersTbody = usersTable.querySelector('tbody');

const ordersTable = document.getElementById('ordersTable');
const ordersTbody = ordersTable.querySelector('tbody');

// Form inputs
const newUserName = document.getElementById('newUserName');
const createUserBtn = document.getElementById('createUser');

const newOrderUserId = document.getElementById('newOrderUserId');
const newOrderItem = document.getElementById('newOrderItem');
const createOrderBtn = document.getElementById('createOrder');

async function fetchJson(url, options={}) {
  const res = await fetch(url, { cache: 'no-store', ...options });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

// --- USERS ---

async function loadUsers() {
  usersTbody.innerHTML = '<tr><td colspan="3">Loading...</td></tr>';
  usersTable.style.display = 'table';
  try {
    const users = await fetchJson('http://localhost:5001/users');
    if(users.length === 0) usersTbody.innerHTML = '<tr><td colspan="3">No users found</td></tr>';
    else {
      usersTbody.innerHTML = users.map(u => `
        <tr>
          <td>${u.id}</td>
          <td><input type="text" value="${u.name}" data-id="${u.id}" class="editUserName" /></td>
          <td>
            <button class="updateUser" data-id="${u.id}">Update</button>
            <button class="deleteUser" data-id="${u.id}">Delete</button>
          </td>
        </tr>
      `).join('');
    }
  } catch(e) {
    usersTbody.innerHTML = `<tr><td colspan="3" style="color:red">Error: ${e.message}</td></tr>`;
  }
}

userBtn.addEventListener('click', loadUsers);

// CREATE USER
createUserBtn.addEventListener('click', async () => {
  const name = newUserName.value.trim();
  if(!name) return alert('Name required');
  try {
    await fetchJson('http://localhost:5001/users', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({name})
    });
    newUserName.value = '';
    loadUsers();
  } catch(e){ alert(e.message); }
});

// UPDATE / DELETE USERS
usersTbody.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if(e.target.classList.contains('updateUser')) {
    const input = usersTbody.querySelector(`.editUserName[data-id='${id}']`);
    const name = input.value.trim();
    if(!name) return alert('Name required');
    try {
      await fetchJson(`http://localhost:5001/users/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({name})
      });
      loadUsers();
    } catch(e){ alert(e.message); }
  }
  if(e.target.classList.contains('deleteUser')) {
    if(!confirm('Delete user?')) return;
    try {
      await fetchJson(`http://localhost:5001/users/${id}`, { method: 'DELETE' });
      loadUsers();
    } catch(e){ alert(e.message); }
  }
});

// --- ORDERS ---

async function loadOrders() {
  ordersTbody.innerHTML = '<tr><td colspan="4">Loading...</td></tr>';
  ordersTable.style.display = 'table';
  try {
    const orders = await fetchJson('http://localhost:5002/orders');
    if(orders.length === 0) ordersTbody.innerHTML = '<tr><td colspan="4">No orders found</td></tr>';
    else {
      ordersTbody.innerHTML = orders.map(o => `
        <tr>
          <td>${o.order_id}</td>
          <td><input type="number" value="${o.user_id}" data-id="${o.order_id}" class="editOrderUserId" /></td>
          <td><input type="text" value="${o.item}" data-id="${o.order_id}" class="editOrderItem" /></td>
          <td>
            <button class="updateOrder" data-id="${o.order_id}">Update</button>
            <button class="deleteOrder" data-id="${o.order_id}">Delete</button>
          </td>
        </tr>
      `).join('');
    }
  } catch(e) {
    ordersTbody.innerHTML = `<tr><td colspan="4" style="color:red">Error: ${e.message}</td></tr>`;
  }
}

orderBtn.addEventListener('click', loadOrders);

// CREATE ORDER
createOrderBtn.addEventListener('click', async () => {
  const user_id = parseInt(newOrderUserId.value);
  const item = newOrderItem.value.trim();
  if(!user_id || !item) return alert('User ID and Item required');
  try {
    await fetchJson('http://localhost:5002/orders', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({user_id, item})
    });
    newOrderUserId.value = '';
    newOrderItem.value = '';
    loadOrders();
  } catch(e){ alert(e.message); }
});

// UPDATE / DELETE ORDERS
ordersTbody.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if(e.target.classList.contains('updateOrder')) {
    const userInput = ordersTbody.querySelector(`.editOrderUserId[data-id='${id}']`);
    const itemInput = ordersTbody.querySelector(`.editOrderItem[data-id='${id}']`);
    const user_id = parseInt(userInput.value);
    const item = itemInput.value.trim();
    if(!user_id || !item) return alert('User ID and Item required');
    try {
      await fetchJson(`http://localhost:5002/orders/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({user_id, item})
      });
      loadOrders();
    } catch(e){ alert(e.message); }
  }
  if(e.target.classList.contains('deleteOrder')) {
    if(!confirm('Delete order?')) return;
    try {
      await fetchJson(`http://localhost:5002/orders/${id}`, { method: 'DELETE' });
      loadOrders();
    } catch(e){ alert(e.message); }
  }
});
