// Edite esta lista para adicionar, remover ou alterar produtos e preços.
const products = [
  {id:1,game:'blox',name:'Fruta Perm — Rocket',type:'FRUTA PERMANENTE',price:10.99,icon:'🚀',desc:'Fruta permanente para Blox Fruits.'},
  {id:2,game:'blox',name:'Fruta Perm — Spin',type:'FRUTA PERMANENTE',price:14.99,icon:'🌀',desc:'Fruta permanente para Blox Fruits.'},
  {id:3,game:'blox',name:'Fruta Perm — Flame',type:'FRUTA PERMANENTE',price:24.99,icon:'🔥',desc:'Fruta permanente para Blox Fruits.'},
  {id:4,game:'blox',name:'Gamepass — 2x Dinheiro',type:'GAMEPASS',price:30.99,icon:'💰',desc:'Gamepass para Blox Fruits.'},
  {id:5,game:'blox',name:'Gamepass — 2x Maestria',type:'GAMEPASS',price:35.99,icon:'⚔️',desc:'Gamepass para Blox Fruits.'},
  {id:6,game:'vox',name:'Fruta Perm — Básica',type:'FRUTA PERMANENTE',price:19.99,icon:'💎',desc:'Produto para Vox Seas. Confirme a fruta disponível.'},
  {id:7,game:'vox',name:'Fruta Perm — Especial',type:'FRUTA PERMANENTE',price:45.99,icon:'🌌',desc:'Produto para Vox Seas. Confirme a fruta disponível.'},
  {id:8,game:'vox',name:'Gamepass — Especial',type:'GAMEPASS',price:60.99,icon:'👑',desc:'Gamepass para Vox Seas. Confirme a disponibilidade.'}
];

// IMPORTANTE: troque pelo número da loja, com código do país e DDD.
// Exemplo: 5511999999999
const WHATSAPP_NUMBER = '5500000000000';

let cart = [];
let activeFilter = 'todos';
const money = value => value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

function renderProducts(){
  const list = products.filter(p => activeFilter === 'todos' || p.game === activeFilter);
  document.getElementById('product-grid').innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-art">${p.icon}</div>
      <span class="product-tag">${p.game === 'blox' ? 'BLOX FRUITS' : 'VOX SEAS'} · ${p.type}</span>
      <h3>${p.name}</h3><p>${p.desc}</p>
      <div class="product-bottom"><span class="price">${money(p.price)}</span>
      <button class="add-button" data-add="${p.id}">ADICIONAR +</button></div>
    </article>`).join('');
}
function renderCart(){
  document.getElementById('cart-count').textContent = cart.reduce((n,item)=>n+item.qty,0);
  document.getElementById('cart-total').textContent = money(cart.reduce((n,item)=>n+item.price*item.qty,0));
  const target = document.getElementById('cart-items');
  if(!cart.length){target.innerHTML='<p class="empty-cart">Seu carrinho está vazio.</p>';return;}
  target.innerHTML = cart.map(item=>`<div class="cart-item"><div><strong>${item.name}</strong><small>${item.qty} × ${money(item.price)}</small></div><div><strong>${money(item.qty*item.price)}</strong><br><button class="remove-item" data-remove="${item.id}">Remover</button></div></div>`).join('');
}
document.addEventListener('click',event=>{
  const add = event.target.closest('[data-add]');
  const remove = event.target.closest('[data-remove]');
  if(add){const product=products.find(p=>p.id===Number(add.dataset.add));const existing=cart.find(p=>p.id===product.id);existing?existing.qty++:cart.push({...product,qty:1});renderCart();add.textContent='ADICIONADO ✓';setTimeout(()=>add.textContent='ADICIONAR +',900);}
  if(remove){cart=cart.filter(p=>p.id!==Number(remove.dataset.remove));renderCart();}
});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  button.classList.add('active');activeFilter=button.dataset.filter;renderProducts();
}));
function toggleCart(open){document.body.classList.toggle('cart-open',open);}
document.getElementById('open-cart').addEventListener('click',()=>toggleCart(true));
document.getElementById('close-cart').addEventListener('click',()=>toggleCart(false));
document.getElementById('cart-backdrop').addEventListener('click',()=>toggleCart(false));
document.getElementById('checkout').addEventListener('click',()=>{
  if(!cart.length){alert('Adicione pelo menos um produto ao carrinho.');return;}
  if(WHATSAPP_NUMBER==='5500000000000'){alert('Antes de publicar, abra script.js e coloque o número do WhatsApp da loja em WHATSAPP_NUMBER.');return;}
  const lines=cart.map(p=>`• ${p.name} — ${p.qty}x — ${money(p.price*p.qty)}`).join('\n');
  const total=money(cart.reduce((n,p)=>n+p.price*p.qty,0));
  const message=`Olá! Quero fazer este pedido na Blox Seas Brasil:\n\n${lines}\n\nTotal: ${total}\nPor favor, confirme disponibilidade, pagamento e entrega.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank');
});
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();renderCart();
