import { PRODUCTS } from '../../lib/products';

export function initCheckoutModal() {
  let currentProductId = 'kava-and-go-classic';
  let currentQty = 1;

  const modal = document.getElementById('checkout-modal');
  const modalCard = document.getElementById('modal-card');
  const closeBtn = document.getElementById('close-modal-btn');
  const form = document.getElementById('checkout-form') as HTMLFormElement | null;
  const errorBox = document.getElementById('checkout-error');
  const submitBtn = document.getElementById('pay-submit-btn') as HTMLButtonElement | null;
  const btnSpinner = document.getElementById('pay-btn-spinner');
  const btnText = document.getElementById('pay-btn-text');

  const prodImgWrap = document.getElementById('modal-prod-img-wrap');
  const prodImg = document.getElementById('modal-prod-img') as HTMLImageElement | null;
  const prodName = document.getElementById('modal-prod-name');
  const prodSub = document.getElementById('modal-prod-sub');
  const prodPrice = document.getElementById('modal-prod-price');
  const prodOrigPrice = document.getElementById('modal-prod-orig-price');
  const totalSum = document.getElementById('modal-total-sum');
  const qtyDisplay = document.getElementById('qty-display');
  const selectedProductInput = document.getElementById('selected-product-id') as HTMLInputElement | null;

  function updateView() {
    const p = PRODUCTS[currentProductId] || PRODUCTS['kava-and-go-classic'];
    if (!p) return;

    if (prodImg) {
      prodImg.src = p.image;
      prodImg.alt = p.title;
    }
    if (prodName) prodName.textContent = p.name;
    if (prodSub) prodSub.textContent = `${p.weight} · ${p.blend}`;
    if (prodPrice) prodPrice.textContent = `${p.price} ₴`;
    if (prodOrigPrice) prodOrigPrice.textContent = p.originalPrice ? `${p.originalPrice} ₴` : '';
    if (selectedProductInput) selectedProductInput.value = p.id;
    if (qtyDisplay) qtyDisplay.textContent = String(currentQty);
    if (totalSum) totalSum.textContent = `${p.price * currentQty} ₴`;
    if (prodImgWrap) prodImgWrap.style.backgroundColor = p.imageBg;
  }

  function openModal(productId?: string) {
    if (productId && PRODUCTS[productId]) currentProductId = productId;
    currentQty = 1;
    updateView();

    if (errorBox) {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }

    if (modal && modalCard) {
      modal.classList.remove('opacity-0', 'pointer-events-none');
      modalCard.classList.remove('scale-95');
      modalCard.classList.add('scale-100');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal && modalCard) {
      modal.classList.add('opacity-0', 'pointer-events-none');
      modalCard.classList.remove('scale-100');
      modalCard.classList.add('scale-95');
      document.body.style.overflow = '';
    }
  }

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('pointer-events-none')) {
      closeModal();
    }
  });

  document.getElementById('qty-dec-btn')?.addEventListener('click', () => {
    if (currentQty > 1) {
      currentQty--;
      updateView();
    }
  });

  document.getElementById('qty-inc-btn')?.addEventListener('click', () => {
    if (currentQty < 10) {
      currentQty++;
      updateView();
    }
  });

  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement | null)?.closest('[data-buy-product]');
    if (!target) return;
    e.preventDefault();
    openModal(target.getAttribute('data-buy-product') || undefined);
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    if (submitBtn) submitBtn.disabled = true;
    btnSpinner?.classList.remove('hidden');
    if (btnText) btnText.textContent = 'Генерація рахунку…';
    errorBox?.classList.add('hidden');

    const formData = new FormData(form);
    const payload = {
      productId: currentProductId,
      quantity: currentQty,
      customerName: formData.get('customerName'),
      customerPhone: formData.get('customerPhone'),
      customerEmail: formData.get('customerEmail'),
      comment: formData.get('comment'),
    };

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Помилка створення рахунку');
      }
      if (btnText) btnText.textContent = 'Перехід до оплати…';
      window.location.href = data.pageUrl;
    } catch (err: unknown) {
      if (errorBox) {
        errorBox.textContent = err instanceof Error ? err.message : 'Сталася помилка. Спробуйте ще раз.';
        errorBox.classList.remove('hidden');
      }
      if (submitBtn) submitBtn.disabled = false;
      btnSpinner?.classList.add('hidden');
      if (btnText) btnText.textContent = 'Оплатити через PayMock';
    }
  });
}
