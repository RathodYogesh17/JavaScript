function currency(val) {
    return "" + (val >= 1e12 ? val.toLocaleString() : val.toFixed(2));
  }
  
  function updateTotals() {
    const rows = document.querySelectorAll('.item-row');
    let subtotal = 0, totalDiscount = 0;
  
    rows.forEach(row => {
      const qty = Number(row.querySelector('.item-qty').value);
      const price = Number(row.querySelector('.item-price').value);
      let discount = Number(row.querySelector('.item-discount').value);
  
      if (!qty || qty <= 0 || !price || price <= 0 || isNaN(discount) || discount < 0 || discount > 100) {
        row.querySelector('.item-total').textContent = 'Invalid';
        return;
      }
  
      let itemTotal = qty * price;
      let discAmount = itemTotal * (Math.min(Math.max(discount, 0), 100)/100);
      if (discAmount > itemTotal) discAmount = itemTotal;
      let afterDisc = itemTotal - discAmount;
      row.querySelector('.item-total').textContent = currency(afterDisc);
  
      subtotal += itemTotal;
      totalDiscount += discAmount;
    });
  
    document.getElementById('subtotal').textContent = currency(subtotal);
    document.getElementById('total-discounts').textContent = currency(totalDiscount);
  
    let taxRate = Number(document.getElementById('tax-rate').value);
    if(isNaN(taxRate) || taxRate < 0) taxRate = 0;
    if(taxRate > 100) taxRate = 100;
    document.getElementById('tax-rate').value = taxRate;
    let taxable = subtotal - totalDiscount;
    let taxAmount = taxable * taxRate / 100;
    document.getElementById('tax-amount').textContent = currency(taxAmount);
  
    let grandTotal = taxable + taxAmount;
    document.getElementById('grand-total').textContent = currency(grandTotal);
  }
  
  function validateInvoice() {
    const rows = document.querySelectorAll('.item-row');
    if(rows.length === 0) { alert('Add at least one item.'); return false;}
    for (const row of rows) {
      let name = row.querySelector('.item-name').value.trim();
      let qty = Number(row.querySelector('.item-qty').value);
      let price = Number(row.querySelector('.item-price').value);
      if (!name) { alert('All item names required.'); row.querySelector('.item-name').focus(); return false; }
      if (!qty || qty <= 0) { alert('Quantity must be > 0.'); row.querySelector('.item-qty').focus(); return false;}
      if (!price || price <= 0) { alert('Price must be > 0.'); row.querySelector('.item-price').focus(); return false;}
    }
    let tax = Number(document.getElementById('tax-rate').value);
    if (isNaN(tax) || tax < 0 || tax > 100) {
      alert('Tax rate must be 0–100.');
      document.getElementById('tax-rate').focus();
      return false;
    }
    return true;
  }
  
  function createItemRow() {
    const tr = document.createElement('tr');
    tr.className = 'item-row';
    tr.innerHTML = `
      <td><input type="text" class="item-name" required /></td>
      <td><input type="number" class="item-qty" min="1" step="1" value="1" required /></td>
      <td><input type="number" class="item-price" min="0.01" step="0.01" value="0" required /></td>
      <td><input type="number" class="item-discount" min="0" max="100" step="0.01" value="0" /></td>
      <td class="item-total">0.00</td>
      <td><button type="button" class="delete-item" title="Remove Item">X</button></td>
    `;
    return tr;
  }
  
  document.getElementById('add-item-btn').addEventListener('click', () => {
    document.getElementById('items-body').appendChild(createItemRow());
  });
  
  document.getElementById('items-body').addEventListener('input', e => {
    if (
      ['item-name','item-qty','item-price','item-discount']
      .some(className => e.target.classList.contains(className))
    ) {
      updateTotals();
    }
  });
  
  document.getElementById('items-body').addEventListener('click', e => {
    if (e.target.classList.contains('delete-item')) {
      const rows = document.querySelectorAll('.item-row');
      if(rows.length > 1) {
        e.target.closest('tr').remove();
        updateTotals();
      } else {
        alert('Cannot remove last item.');
      }
    }
  });
  
  document.getElementById('tax-rate').addEventListener('input', updateTotals);
  
  document.getElementById('invoice-form').addEventListener('submit', e => {
    e.preventDefault();
    if (validateInvoice()) updateTotals();
  });
  
  document.getElementById('reset-btn').addEventListener('click', () => {
    const rows = document.querySelectorAll('.item-row');
    rows.forEach((row, i) => { if(i>0) row.remove(); });
    let r = document.querySelector('.item-row');
    r.querySelector('.item-name').value = '';
    r.querySelector('.item-qty').value = 1;
    r.querySelector('.item-price').value = 0;
    r.querySelector('.item-discount').value = 0;
    r.querySelector('.item-total').textContent = '0.00';
    document.getElementById('tax-rate').value = 0;
    document.getElementById('subtotal').textContent = '0.00';
    document.getElementById('total-discounts').textContent = '0.00';
    document.getElementById('tax-amount').textContent = '0.00';
    document.getElementById('grand-total').textContent = '0.00';
  });
  
  window.onload = updateTotals;
  