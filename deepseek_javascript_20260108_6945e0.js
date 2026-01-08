let selectedMethod = '';

// Load cart items
function loadOrderSummary() {
    const orderItems = document.getElementById('order-items');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    orderItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${itemTotal}</span>
        `;
        orderItems.appendChild(itemElement);
    });
    
    document.getElementById('total-amount').textContent = `₹${total}`;
}

// Select payment method
function selectPayment(method) {
    selectedMethod = method;
    
    // Remove selected class from all methods
    document.querySelectorAll('.method').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selected class to clicked method
    event.currentTarget.classList.add('selected');
    
    // Show payment form
    showPaymentForm(method);
}

// Show payment form based on selected method
function showPaymentForm(method) {
    const detailsDiv = document.getElementById('payment-details');
    const title = document.getElementById('method-title');
    
    let formHTML = '';
    
    switch(method) {
        case 'bkash':
            title.textContent = 'bKash পেমেন্ট';
            formHTML = `
                <div class="payment-info">
                    <p>দয়া করে আমাদের bKash নম্বরে পেমেন্ট করুন:</p>
                    <p style="font-size: 1.2rem; color: #2e7d32; font-weight: bold;">
                        017XX-XXXXXX
                    </p>
                    <p>পেমেন্টের পর নিচের তথ্যগুলো দিন:</p>
                    
                    <input type="text" id="bkash-number" class="payment-input" 
                           placeholder="আপনার bKash নম্বর" required>
                    <input type="text" id="transaction-id" class="payment-input" 
                           placeholder="Transaction ID" required>
                    <input type="text" id="sender-number" class="payment-input" 
                           placeholder="পাঠানো নম্বর" required>
                </div>
            `;
            break;
            
        case 'nagad':
            title.textContent = 'Nagad পেমেন্ট';
            formHTML = `
                <div class="payment-info">
                    <p>আমাদের Nagad নম্বর:</p>
                    <p style="font-size: 1.2rem; color: #2e7d32; font-weight: bold;">
                        017XX-XXXXXX
                    </p>
                    <input type="text" id="nagad-number" class="payment-input" 
                           placeholder="আপনার Nagad নম্বর" required>
                    <input type="text" id="nagad-transaction" class="payment-input" 
                           placeholder="Transaction ID" required>
                </div>
            `;
            break;
            
        case 'rocket':
            title.textContent = 'Rocket পেমেন্ট';
            formHTML = `
                <div class="payment-info">
                    <p>আমাদের Rocket নম্বর:</p>
                    <p style="font-size: 1.2rem; color: #2e7d32; font-weight: bold;">
                        017XX-XXXXXX
                    </p>
                    <input type="text" id="rocket-number" class="payment-input" 
                           placeholder="আপনার Rocket নম্বর" required>
                    <input type="text" id="rocket-transaction" class="payment-input" 
                           placeholder="Transaction ID" required>
                </div>
            `;
            break;
            
        case 'cod':
            title.textContent = 'ক্যাশ অন ডেলিভারি';
            formHTML = `
                <div class="payment-info">
                    <p style="color: #f57c00; font-weight: bold;">
                        ⚠️ অনুগ্রহ করে সঠিক ঠিকানা দিন
                    </p>
                    <p>ডেলিভারি চার্জ: ₹50</p>
                    <input type="text" id="delivery-address" class="payment-input" 
                           placeholder="পুরো ঠিকানা" required>
                    <input type="text" id="customer-phone" class="payment-input" 
                           placeholder="যোগাযোগ নম্বর" required>
                    <textarea id="special-instruction" class="payment-input" 
                              placeholder="বিশেষ নির্দেশনা (ঐচ্ছিক)" rows="3"></textarea>
                </div>
            `;
            break;
    }
    
    detailsDiv.innerHTML = formHTML;
}

// Process payment
function processPayment() {
    if (!selectedMethod) {
        alert('দয়া করে একটি পেমেন্ট পদ্ধতি নির্বাচন করুন।');
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('আপনার কার্টে কোন পণ্য নেই!');
        return;
    }
    
    // Validate form based on payment method
    if (!validateForm()) {
        return;
    }
    
    // Process the payment
    switch(selectedMethod) {
        case 'cod':
            if (confirm('আপনি কি নিশ্চিত যে আপনি ক্যাশ অন ডেলিভারি চান?')) {
                completePayment();
            }
            break;
        default:
            alert(`আপনার ${selectedMethod} পেমেন্ট প্রক্রিয়াধীন...`);
            completePayment();
    }
}

function validateForm() {
    // Basic validation
    if (selectedMethod !== 'cod') {
        const transactionId = document.querySelector('#transaction-id, #nagad-transaction, #rocket-transaction');
        if (!transactionId || !transactionId.value.trim()) {
            alert('দয়া করে Transaction ID দিন।');
            return false;
        }
    }
    
    return true;
}

function completePayment() {
    // Here you would typically send data to server
    alert('পেমেন্ট সফলভাবে সম্পন্ন হয়েছে! আপনার অর্ডারটি গ্রহণ করা হয়েছে।');
    
    // Clear cart
    localStorage.removeItem('cart');
    
    // Redirect to thank you page
    setTimeout(() => {
        window.location.href = 'thankyou.html';
    }, 2000);
}

// Load order summary when page loads
document.addEventListener('DOMContentLoaded', loadOrderSummary);