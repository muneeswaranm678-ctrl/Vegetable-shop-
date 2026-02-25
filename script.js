function showForm(vegetable) {
  document.getElementById('order-form').classList.remove('hidden');
  document.getElementById('vegetable').value = vegetable;
  window.scrollTo(0, document.body.scrollHeight);
}

function hideForm() {
  document.getElementById('order-form').classList.add('hidden');
}

function submitOrder(event) {
  event.preventDefault();
  const veg = document.getElementById('vegetable').value;
  const qty = document.getElementById('quantity').value;
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address').value;

  alert(`Order Placed!\n\nVegetable: ${veg}\nQuantity: ${qty}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}`);
  
  hideForm();
  event.target.reset();
}

