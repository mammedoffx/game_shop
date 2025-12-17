let container = document.getElementById('container');
let cartItems = document.getElementById('cartItems');
let basket  = [];

function showProdcut(){
    container.innerHTML = "";
    data.map(item=>{
        container.innerHTML+=` 
        <div class="overflow-hidden rounded-3xl bg-[#f1f1f1] shadow-lg">
            <div class="relative">
                <img src="${item.image}" class="h-80 w-full object-cover" alt="${item.title || ''}" />

                <div class="absolute right-4 top-4 rounded-xl bg-[#0b73ff] px-3 py-1 text-sm font-black text-white">
                    $${Number(item.price || 0).toFixed(2)}
                </div>
            </div>

            <div class="flex items-center justify-between p-6">
                <div>
                    <p class="text-sm text-slate-500">${item.category || ''}</p>
                    <h3 class="font-extrabold text-slate-900">
                        ${item.title || ''}
                    </h3>
                </div>

                <button onclick="addbasket('${item.id}')" class="grid h-12 w-12 place-items-center rounded-full bg-[#ff6b6b] text-white shadow">
                    <i class="fa-solid fa-bag-shopping"></i>
                </button>
            </div>
        </div>`;
    })
}
showProdcut();

function addbasket (id) {
    let basketall = data.find(item=>item.id == id);

    if(basketall && !basket.some(item=>item.id === basketall.id)) {
        basket.push(basketall);
        console.log("Menim Sebetim:",basket);
    }

    sebetgoster();
    totalHesabla();
}

function sebetgoster() {
    cartItems.innerHTML='';
    basket.map(item=>{
        cartItems.innerHTML+=`
        <div class="flex items-center justify-between border-b pb-3">
            <div class="flex items-center gap-3">
                <img src="${item.image }" class="w-14 h-14 rounded-lg border object-cover" alt="product"">
                <div class="max-w-[200px]">
                    <h4 class="font-semibold text-gray-800 line-clamp-1">${item.title || ''}</h4>
                    <p class="text-sm text-gray-500">${item.category || ''}</p>
                    <p class="text-green-600 font-semibold">$${Number(item.price || 0).toFixed(2)}</p>
                </div>
            </div>
            <button onclick="sil(${item.id})" class="text-red-500 hover:text-red-700">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
        `;
    })
}

function sil(id) {
    basket = basket.filter(item => item.id !== id);
    sebetgoster();
    totalHesabla();
}

function totalHesabla() {
    let total = 0;

    basket.forEach(item => {
        total += Number(item.price || 0);
    });

    document.getElementById("totalPrice").innerText = total.toFixed(2) + " $";
}
