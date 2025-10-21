let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editingIndex = null;

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const saveBtn = document.getElementById('saveBtn');
const contactList = document.getElementById('contactList');

function renderContacts() {
  contactList.innerHTML = '';
  contacts.forEach((contact, index) => {
    const div = document.createElement('div');
    div.className = 'contact-card';
    div.innerHTML = `
      <p><strong>${contact.name}</strong></p>
      <p>${contact.email}</p>
      <p>${contact.phone}</p>
      <div class="contact-actions">
        <button class="edit" onclick="editContact(${index})">Edit</button>
        <button class="delete" onclick="deleteContact(${index})">Delete</button>
      </div>
    `;
    contactList.appendChild(div);
  });
}

saveBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !email || !phone) {
    alert('Please fill all fields!');
    return;
  }

  if (editingIndex !== null) {
    contacts[editingIndex] = { name, email, phone };
    editingIndex = null;
    saveBtn.textContent = 'Add Contact';
  } else {
    contacts.push({ name, email, phone });
  }

  localStorage.setItem('contacts', JSON.stringify(contacts));
  nameInput.value = '';
  emailInput.value = '';
  phoneInput.value = '';
  renderContacts();
});

function editContact(index) {
  const contact = contacts[index];
  nameInput.value = contact.name;
  emailInput.value = contact.email;
  phoneInput.value = contact.phone;
  editingIndex = index;
  saveBtn.textContent = 'Update Contact';
}

function deleteContact(index) {
  if (confirm('Are you sure you want to delete this contact?')) {
    contacts.splice(index, 1);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    renderContacts();
  }
}

renderContacts();
