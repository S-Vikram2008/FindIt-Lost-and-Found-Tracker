
let results = document.getElementById('results');
let spin = document.getElementById('spin');
let noitems = document.getElementById('no-items');
let reportform=document.querySelector('.report-form');
let reportmodel=document.getElementById('reportmodel');

let totalCards=document.getElementById('total-cards');
let lostCards=document.getElementById('lost-cards');
let foundCards=document.getElementById('found-cards');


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
        return null;
    }
}

async function getCardStats(){

    let lost=0;
    let found=0;

    const {data,error}=await supabaseclient.from('items').select('*').eq('is_deleted', false);
    if (error){
        alertmodal("Cannot fetch Card Stats right now . Please try again later ... ",'❌');
        return;
    }
    else{
        totalCards.textContent=data.length;
    }
    

    for (const item of data){
        if (item.item_type=='LOST'){
            lost+=1;
        }
        else{
            found+=1;
        }
    }

    lostCards.textContent=lost;
    foundCards.textContent=found;
}


window.addEventListener("load",async function(){

    await getCardStats()
    let user=document.getElementById('user');
    let id=await getUserID();
    user.textContent=await getUserName(id);

})

async function getUserName(id){
    const {data,error}=await supabaseclient.from('users').select('username').eq('user_id',id).maybeSingle();
    if (error){
        alertmodal("Cannot fetch Username right now ...",'❌');
        return '';
    }
    else{
        return data.username;
    }
}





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

async function DeleteChange(item_id){
    let user_id=await getUserID();
    const {data,error}=await supabaseclient.from('items').update({is_deleted:true}).eq('id',item_id).eq('user_id', user_id)
        .eq('is_deleted', false);

    if (error){
        alertmodal("Cannot delete item right now. Please try again later",'❌');
    }
    else {
        await displayItems();
        await getCardStats();

        alertmodal("Deleted the card successfully ...",'✅');
    }
}


async function fetchItems() {

    const { data, error } = await supabaseclient.from('items')
        .select('id,item_name,item_type,location,created_at,image_path,username,user_id')
        .order('created_at', { ascending: false })
        .eq('is_deleted', false)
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
    let ID=await getUserID();

    results.innerHTML = '';

    if (items.length != 0) {

        noitems.setAttribute('hidden', '');

        for (const item of items) {

            let column = document.createElement('div');
            column.classList.add('col-12', 'col-md-4', 'col-lg-3');

            let card = document.createElement('div');
            card.classList.add('card', 'p-3', 'mb-3', 'mt-3');

            let cardimgdiv=document.createElement('div');
            cardimgdiv.classList.add('card-img-top');

            let cardimg=document.createElement('img');
            cardimg.setAttribute('width','330px');
            cardimg.setAttribute('height','300px');


            cardimgdiv.appendChild(cardimg);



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
            viewbtn.style.color = '#7a5600';
            viewbtn.style.borderColor = '#f5b301';

            let deleteBtn = document.createElement('button');

            deleteBtn.textContent = 'Delete Item';
            deleteBtn.classList.add('btn','btn-danger','btn-sm');
            

            if (item.user_id ===ID) {
                
                deleteBtn.hidden = false;
            } 
            else {
                deleteBtn.hidden = true;
            }


            deleteBtn.addEventListener("click",async function(){
                await DeleteChange(item.id);
            })

            let postedby = document.createElement('p');

            postedby.textContent = 'Posted by: ' + item.username;
            postedby.style.fontSize = '13px';
            postedby.style.color = '#64748b';
            postedby.classList.add('mt-2');

            

            viewbtn.addEventListener("click",function(){

                item_id = item.id;
                badgeModal.textContent=badge.textContent;
                ds1.textContent=badge.textContent.toLowerCase();
                ds2.textContent=badge.textContent.toLowerCase();

                if (badge.textContent=='LOST'){
                    badgeModal.classList.add('bg-danger');
                    badgeModal.classList.remove('bg-success');
                }
                if (badge.textContent=='FOUND'){
                    badgeModal.classList.add('bg-success');
                    badgeModal.classList.remove('bg-danger');
                }


                itemName.textContent=cardtitle.textContent;
                itemLocation.textContent=cardlocation.textContent;
                modal.show();
            })


            if(item.image_path)
            {
                const {data} = await supabaseclient
                    .storage
                    .from('item-images')
                    .getPublicUrl(item.image_path);

                cardimg.src = data.publicUrl;
            }
            else
            {
                cardimg.src = 'no-image.png';
            }

            card.appendChild(badge);
            card.appendChild(cardimgdiv);
            card.appendChild(cardtitle);
            card.append(locationanddate);
            card.appendChild(viewbtn);
            card.appendChild(deleteBtn);
            card.appendChild(postedby);

            column.appendChild(card);

            results.appendChild(column);


        };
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
reportbtn.classList.add('bg-warning');

let itemname = document.getElementById('itemname');
let category = document.getElementById('category');
let itemlocation = document.getElementById('location');
let Description = document.getElementById('description');



cancelbtn.addEventListener("click", function (){

    itemname.classList.remove('border-danger');
    category.classList.remove('border-danger');
    itemlocation.classList.remove('border-danger');
    Description.classList.remove('border-danger');

    reportform.reset();
    bootstrap.Modal.getOrCreateInstance(reportmodel).hide();
});


async function insertRecords(itemName, Category, Description, locate, itemType,imageurl,username) {

    let userid = await getUserID();

    if (userid) {

        const { data, error } = await supabaseclient.from('items').insert({
            user_id: userid,
            item_name: itemName.toUpperCase(),
            description: Description.toUpperCase(),
            item_type: itemType.toUpperCase(),
            category: Category.toUpperCase(),
            location: locate.toUpperCase(),
            image_path:imageurl,
            username:username
        });

        if (error) {
            alertmodal(error.message, '❌');
        }
        else {
            reportform.reset();
            bootstrap.Modal.getOrCreateInstance(reportmodel).hide();
            alertmodal("Item Reported Successfully ", '✅');
            loadItems();
            await getCardStats();
        }

    }
    else {
        return;
    }
}

async function cleanimage(filename){
    let userid=await getUserID();
    let extension=filename.split('.').pop();

    let fileurl = userid+'/'+crypto.randomUUID()+'.' + extension;

    return fileurl;
}

async function uploadimage(imageurl,file){
    const {data,error}=await supabaseclient.storage.from('item-images').upload(imageurl,file);
    if(error)
    {
        alertmodal(error.message,'❌');
        return false;
    }

    return true;

}

async function generateurl(imageurl){
    const {data,error}=await supabaseclient.storage.from('item-images').getPublicUrl(imageurl);
    return data.publicUrl;
}


reportbtn.addEventListener("click", async function () {
    let valid = true;

    if (itemname.value.trim() == '') {
        itemname.classList.add('border-danger');
        valid = false;
    }
    else {
        itemname.classList.remove('border-danger');
    }

    if (category.value.trim() == '') {
        category.classList.add('border-danger');
        valid = false;
    }
    else {
        category.classList.remove('border-danger');
    }

    if (itemlocation.value.trim() == '') {
        itemlocation.classList.add('border-danger');
        valid = false;
    }
    else {
        itemlocation.classList.remove('border-danger');
    }

    if (Description.value.trim() == '') {
        Description.classList.add('border-danger');
        valid = false;
    }
    else {
        Description.classList.remove('border-danger');
    }

    if (!valid) {
        return;
    }

    let id = await getUserID();

    let username = await getUserName(id);

    let imagedata = document.getElementById('imgdata');
    let file = imagedata.files[0];

    let imageurl = null;

    if (file) {
        imageurl = await cleanimage(file.name);
        let uploaded = await uploadimage(imageurl, file);
    }

    validateReport(itemname, category, Description, itemlocation, imageurl, username);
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


function validateReport(itemname,category, description, Location,imageurl,username) {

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
        insertRecords(itemName, Category, Description,locate, itemType,imageurl,username);
    }
}


function validateClaim(description){
    if (description.value.trim()==''){
        description.classList.add('border-danger');
        return false;
    }
    else{
        description.classList.remove('border-danger');
        return true;
    }
}

async function InsertClaim(item_id, user_id, proof, recipient_id, username, itemname) {


    const { data, error } = await supabaseclient
        .from('claims')
        .insert({
            item_id: item_id,
            user_id: user_id,
            description: proof,
            recipient_id: recipient_id,
            username: username,
            item_name: itemname
        });

    if (error) {
        alertmodal(error.message, '❌');
        return false;
    }

    return true;
}


async function getClaimDetails(){
    let user_id=await getUserID();
    let proof=description.value.trim();
    let username;
    let recipient_id;
    let itemname;

    const {data,error}=await supabaseclient.from('users').select('username').eq('user_id',user_id).eq('is_deleted',false).single();
    if (error)
    {
        alertmodal("Cannot fetch Details. Please try again by logging out and login in again ... ",'❌');
        return null;
    }
    else
    {
        username=data.username;
    }

    const {data:newdata,error:newerror}=await supabaseclient.from('items').select('user_id,item_name').eq('id',item_id).single();
    if (newerror)
    {
        alertmodal("Cannot fetch Details of the founder. Please try again later ... ",'❌');
        return null;
    }
    else{
        recipient_id=newdata.user_id;
        itemname=newdata.item_name;
    }

    if (user_id === recipient_id)
    {
        alertmodal("You cannot claim your own reported item.",'❌');
        return null;
    }

    return {item_id,user_id,proof,recipient_id,username,itemname};

}


const claimModal = document.getElementById('claim-modal');
let badgeModal=document.getElementById('item-type');
let itemName=document.getElementById('item-name');
let itemLocation=document.getElementById('item-location');

const modal = new bootstrap.Modal(claimModal);
let cancelBtn=document.getElementById('cancelBtn');
let claimform=document.getElementById('claim-form');
let submitclaim=document.getElementById('submitclaim');

let description=document.getElementById('claim-description');
let item_id;

let ds1=document.getElementById('ds1');
let ds2=document.getElementById('ds2');

cancelBtn.addEventListener("click",function(){
    description.classList.remove('border-danger');
    modal.hide();
    claimform.reset();
})

submitclaim.addEventListener("click",async function(){
    let validity=validateClaim(description);
    if (validity)
    {
        let details=await getClaimDetails();

        if (details)
        {
            let result=await InsertClaim(details.item_id,details.user_id,details.proof,details.recipient_id,details.username,details.itemname);

            if (result)
            {
                alertmodal("Claim Request Sent Successfully and is under review ...",'✅');
                await displayItems();
                
            }
            claimform.reset();
            description.classList.remove('border-danger');
            modal.hide();
            
        }
        else
        {
            return;
        }
        
    }
})









