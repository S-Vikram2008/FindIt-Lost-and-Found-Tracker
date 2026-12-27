
let results = document.getElementById('results');
let spin = document.getElementById('spin');
let noitems = document.getElementById('no-items');
let reportform=document.querySelector('.report-form');
let reportmodel=document.getElementById('reportmodel');

const url = 'https://cxzdkhugyvuoshqiwgsr.supabase.co';
const key = 'sb_publishable_Sdg0BsBFtdr_bBYrW4Lk_g_cKKCB13J';
const supabaseclient = window.supabase.createClient(url, key);


async function getUserID() {
    const { data, error } = await supabaseclient.auth.getUser();

    if (data.user) {
        return data.user.id;
    }
    else {
        window.location.href = 'signin.html';
    }
}


getUserID();


function alertmodal(alertmsg, symbol) {

    let main = document.getElementById('main');
    let modaldiv = document.createElement('div');
    modaldiv.classList.add('modal', 'fade');
    modaldiv.setAttribute('tabindex', '-1');

    let dialogdiv = document.createElement('div');
    dialogdiv.classList.add('modal-dialog', 'modal-dialog-centered');

    let contentdiv = document.createElement('div');
    contentdiv.classList.add('modal-content');
    contentdiv.style.borderRadius = "20px";

    let headerdiv = document.createElement('div');
    headerdiv.classList.add('modal-header');
    headerdiv.style.fontSize = "40px";
    headerdiv.style.fontWeight = '700';

    let sign = document.createElement('p');
    sign.classList.add('mx-auto', 'text-danger');
    sign.textContent = symbol;

    headerdiv.appendChild(sign);

    let bodydiv = document.createElement('div');
    bodydiv.classList.add('modal-body');

    let msg = document.createElement('p');
    msg.classList.add('text-center');
    msg.textContent = alertmsg;

    let trybtn = document.createElement('button');
    trybtn.classList.add('btn', 'btn-danger', 'text-white', 'mx-auto', 'd-block', 'w-100');
    trybtn.style.fontSize = '17px';
    trybtn.style.borderRadius = '20px';
    trybtn.style.fontWeight = '700';
    trybtn.id = 'try-again-alert';
    trybtn.textContent = 'OK';

    bodydiv.appendChild(msg);
    bodydiv.appendChild(trybtn);

    contentdiv.appendChild(headerdiv);
    contentdiv.appendChild(bodydiv);

    dialogdiv.appendChild(contentdiv);

    modaldiv.appendChild(dialogdiv);

    main.appendChild(modaldiv);

    let alertmodal = new bootstrap.Modal(modaldiv);
    alertmodal.show();

    trybtn.onclick = function () {
        alertmodal.hide();
    };


    modaldiv.addEventListener('hidden.bs.modal', function () {
        alertmodal.dispose();
        modaldiv.remove();
    });

}


async function fetchItems() {

    const { data, error } = await supabaseclient.from('items')
        .select('item_name,item_type,location,created_at')
        .order('created_at', { ascending: false })
        .limit(4);

    if (error) {
        alertmodal("Error in fetching the database. Please Try again later ... ", '❌');
        return [];
    }
    else {
        return data;
    }
}


async function displayItems() {

    let items = await fetchItems();
    results.innerHTML = '';

    if (items.length != 0) {

        noitems.setAttribute('hidden', '');

        items.forEach(item => {

            let column = document.createElement('div');
            column.classList.add('col-12', 'col-md-4', 'col-lg-3');

            let card = document.createElement('div');
            card.classList.add('card', 'p-3', 'mb-3', 'mt-3');

            let cardbody = document.createElement('div');
            cardbody.classList.add('card-body');

            let badge = document.createElement('div');

            if (item.item_type === 'LOST') {
                badge.classList.add('badge', 'rounded-pill', 'w-25', 'mb-3', 'text-white');
                badge.style.backgroundColor = '#dc3545';
            }
            else if (item.item_type === 'FOUND') {
                badge.classList.add('badge', 'rounded-pill', 'w-25', 'mb-3', 'text-white');
                badge.style.backgroundColor = '#198754';
            }

            badge.textContent = item.item_type;
            badge.style.fontFamily = 'Inter';
            badge.style.fontWeight = '600';
            badge.style.fontSize = '11px';

            let cardtitle = document.createElement('div');
            cardtitle.classList.add('card-title');
            cardtitle.textContent = item.item_name;
            cardtitle.style.fontSize = '16px';
            cardtitle.style.fontWeight = '600';
            cardtitle.style.fontFamily = 'Poppins';

            let locationanddate = document.createElement('div');
            locationanddate.classList.add('d-flex', 'flex-wrap', 'gap-3');

            let cardlocation = document.createElement('p');
            cardlocation.textContent = '📍 ' + item.location;
            cardlocation.style.fontFamily = 'Inter';
            cardlocation.style.fontWeight = '400';
            cardlocation.style.fontSize = '13px';
            cardlocation.style.color = '#64748b';

            let carddate = document.createElement('p');
            carddate.textContent = '📆 ' + new Date(item.created_at).toLocaleDateString('en-IN');
            carddate.style.fontFamily = 'Inter';
            carddate.style.fontWeight = '400';
            carddate.style.fontSize = '13px';
            carddate.style.color = '#64748b';

            locationanddate.appendChild(cardlocation);
            locationanddate.appendChild(carddate);

            let viewbtn = document.createElement('button');
            viewbtn.classList.add('btn', 'w-100', 'rounded');

            viewbtn.textContent = 'Claim';
            viewbtn.style.fontFamily = 'Inter';
            viewbtn.style.fontWeight = '600';
            viewbtn.style.fontSize = '13px';
            viewbtn.style.backgroundColor = '#ffe08a';
            viewbtn.style.Color = '#7a5600';
            viewbtn.style.borderColor = '#f5b301';

            card.appendChild(badge);
            card.appendChild(cardtitle);
            card.append(locationanddate);
            card.appendChild(viewbtn);

            column.appendChild(card);

            results.appendChild(column);

        });
    }
    else {
        noitems.removeAttribute('hidden');
        return [];
    }
}


async function loadItems() {

    spin.classList.remove('d-none');
    noitems.setAttribute('hidden', '');

    await displayItems();

    spin.classList.add('d-none');
}


loadItems();


logout = document.getElementById('logout');

logout.addEventListener("click", async function () {

    const { error } = await supabaseclient.auth.signOut();

    if (error) {
        alertmodal("Unable to Log out. Please wait for some time and Try again ...", '❌');
    }

    window.location.href = 'signin.html';
});


let cancelbtn = document.getElementById('cancelbtn');
let reportbtn = document.getElementById('reportbtn');

cancelbtn.addEventListener("click", function () {
    reportform.reset();
    bootstrap.Modal.getOrCreateInstance(reportmodel).hide();
});


async function insertRecords(itemName, Category, Description, locate, itemType) {

    let userid = await getUserID();

    if (userid) {

        const { data, error } = await supabaseclient.from('items').insert({
            user_id: userid,
            item_name: itemName.toUpperCase(),
            description: Description.toUpperCase(),
            item_type: itemType.toUpperCase(),
            category: Category.toUpperCase(),
            location: locate.toUpperCase()
        });

        if (error) {
            alertmodal(error.message, '❌');
        }
        else {
            reportform.reset();
            bootstrap.Modal.getOrCreateInstance(reportmodel).hide();
            alertmodal("Item Reported Successfully ", '✅');
            loadItems();
        }

    }
    else {
        return;
    }
}


reportbtn.addEventListener("click", () => {

    let itemname = document.getElementById('itemname');
    let category = document.getElementById('category');
    let location = document.getElementById('location');
    let description = document.getElementById('description');

    validateReport(itemname, category, description, location);
});


let lostbtn = document.getElementById('lostbtn');
let foundbtn = document.getElementById('foundbtn');


foundbtn.addEventListener("click", function () {

    if (!(foundbtn.classList.contains('btn-primary'))) {

        foundbtn.classList.add('btn-primary');
        foundbtn.classList.add('text-white');

        lostbtn.classList.remove('btn-danger');
        lostbtn.classList.remove('text-white');
        lostbtn.classList.add('border-dark');

    }
});


lostbtn.addEventListener("click", function () {

    if (!(lostbtn.classList.contains('btn-danger'))) {

        lostbtn.classList.add('btn-danger');
        lostbtn.classList.add('text-white');

        foundbtn.classList.remove('btn-primary');
        foundbtn.classList.remove('text-white');
        foundbtn.classList.add('border-dark');

    }
});


function validateReport(itemname, category, description, Location) {

    let itemName = itemname.value;
    let Category = category.value;
    let Description = description.value;
    let locate = Location.value;
    let itemType;

    if (lostbtn.classList.contains('btn-danger')) {
        itemType = 'LOST';
    }
    else {
        itemType = 'FOUND';
    }

    if (itemName.trim() != '' && Category.trim() != '' && Description.trim() != '' && locate.trim() != '') {
        insertRecords(itemName, Category, Description, locate, itemType);
    }
}
