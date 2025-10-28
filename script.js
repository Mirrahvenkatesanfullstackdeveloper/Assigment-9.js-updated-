let contacts = [];
let editIndex = null;

// ===============================
//  FETCH CONTACTS FROM JSON FILE
// ===============================
async function fetchContacts() {
  try {
    const res = await fetch('../contacts.json');
    if (!res.ok) throw new Error('Failed to load contacts');
    contacts = await res.json();
    displayContacts(contacts);
  } catch (error) {
    alert('⚠️ Error: ' + error.message);
  }
}

// ===============================
//  DISPLAY ALL CONTACTS
// ===============================
function displayContacts(contactList) {
  const container = document.getElementById('contactList');
  container.innerHTML = '';

  if (contactList.length === 0) {
    container.innerHTML = '<p>No contacts found.</p>';
    return;
  }

  contactList.forEach((contact, index) => {
    const div = document.createElement('div');
    div.className = 'contact-item';
    div.innerHTML = `
      <span>${contact.name} - ${contact.phone}</span>
      <div>
        <button class="edit" onclick="editContact(${index})">Edit</button>
        <button onclick="deleteContact(${index})">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// ===============================
//  VALIDATE INPUTS
// ===============================
function validateInputs(name, phone) {
  const phonePattern = /^[0-9]{10}$/; // exactly 10 digits

  if (name.trim() === '' || phone.trim() === '') {
    alert('⚠️ Please enter both name and phone number.');
    return false;
  }

  if (!phonePattern.test(phone)) {
    alert('⚠️ Phone number must be exactly 10 digits (numbers only).');
    return false;
  }

  return true;
}

// ===============================
//  ADD CONTACT
// ===============================
document.getElementById('addBtn').addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Validate before adding
  if (!validateInputs(name, phone)) return;

  // Check for duplicate name
  const duplicate = contacts.some(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
  if (duplicate) {
    alert('⚠️ Contact name already exists. Please use a different name.');
    return;
  }

  // Add contact
  contacts.push({ name, phone });
  displayContacts(contacts);
  clearInputs();
  alert('✅ Contact added successfully!');
});

// ===============================
//  EDIT CONTACT
// ===============================
function editContact(index) {
  const contact = contacts[index];
  document.getElementById('name').value = contact.name;
  document.getElementById('phone').value = contact.phone;
  editIndex = index;

  document.getElementById('addBtn').style.display = 'none';
  document.getElementById('updateBtn').style.display = 'inline-block';
}

// ===============================
//  UPDATE CONTACT
// ===============================
document.getElementById('updateBtn').addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Validate
  if (!validateInputs(name, phone)) return;

  // Prevent updating to duplicate name (except itself)
  const duplicate = contacts.some(
    (c, i) => c.name.toLowerCase() === name.toLowerCase() && i !== editIndex
  );
  if (duplicate) {
    alert('⚠️ Another contact with this name already exists.');
    return;
  }

  contacts[editIndex] = { name, phone };
  displayContacts(contacts);
  clearInputs();

  document.getElementById('addBtn').style.display = 'inline-block';
  document.getElementById('updateBtn').style.display = 'none';
  editIndex = null;

  alert('✅ Contact updated successfully!');
});

// ===============================
//  DELETE CONTACT
// ===============================
function deleteContact(index) {
  if (confirm('🗑️ Are you sure you want to delete this contact?')) {
    contacts.splice(index, 1);
    displayContacts(contacts);
    alert('✅ Contact deleted successfully.');
  }
}

// ===============================
//  SEARCH CONTACTS
// ===============================
document.getElementById('search').addEventListener('input', (e) => {
  const searchText = e.target.value.toLowerCase();
  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchText) ||
      c.phone.includes(searchText)
  );
  displayContacts(filtered);
});

// ===============================
//  CLEAR INPUT FIELDS
// ===============================
function clearInputs() {
  document.getElementById('name').value = '';
  document.getElementById('phone').value = '';
}

// ===============================
// INITIALIZE
// ===============================
fetchContacts();
