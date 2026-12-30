const url = 'https://cxzdkhugyvuoshqiwgsr.supabase.co';
const key = 'sb_publishable_Sdg0BsBFtdr_bBYrW4Lk_g_cKKCB13J';
const supabaseclient = window.supabase.createClient(url, key);


async function getUserID(){
    const {data,error}=await supabaseclient.auth.getUser();
    if (data.user){
        return data.user.id;
    }
    else{
        window.location.href='signin.html';
        return null;
    }
}

// Used to redirect the user who goes to myreport page without logging in ... 
getUserID();

async function logout(){
    const {data,error}=await supabaseclient.auth.signOut();
    if (error){
        alert("Please wait for some time and Log out again ... ");
    }
    else{
        window.location.href='signin.html';
    }
}

let logoutbtn=document.getElementById('logout');
logoutbtn.addEventListener("click",async function(){
    await logout();
})

let myclaims=document.getElementById('myclaims');
let heading=document.getElementById('heading');
heading.style.fontSize='32px';
heading.style.fontWeight='400';
heading.style.color='#1c1a4a';


function createClaim(itemname,status,emailID){

    let column = document.createElement('div');
    column.classList.add('col-12');

    let card=document.createElement('div');
    card.classList.add('card');
    card.style.border='1px solid #d5daea';
    card.style.borderRadius='14px';


    let header=document.createElement('div');
    header.classList.add('card-header');
    header.style.backgroundColor='#ffffff';

    let namestatus=document.createElement('div');
    namestatus.classList.add('d-flex','justify-content-between');

    let itemName=document.createElement('p');
    itemName.textContent=itemname;
    itemName.style.fontSize='22px';
    itemName.style.fontWeight='400';
    itemName.style.color='#1c1a4a';

    let Status=document.createElement('badge');
    Status.classList.add('badge','rounded-pill');
    Status.style.fontSize='18px';
    Status.style.borderRadius='10px';
    Status.style.marginTop='20px';
    Status.textContent=status;

    if (status=='Accepted'){
        Status.style.color='#146c43';
        Status.style.backgroundColor='#e2f4ea';
    }
    else if (status=='Rejected'){
        Status.style.color='#b42332';
        Status.style.backgroundColor='#fde8ea';
    }
    else{
        Status.style.color='#495057';
        Status.style.backgroundColor='#e9ecef';
    }

    namestatus.appendChild(itemName);
    namestatus.appendChild(Status);

    let sentence=document.createElement('p');
    sentence.style.fontSize='17px';
    sentence.style.fontWeight='400';
    sentence.style.color='#1c1a4a';
    sentence.textContent='Your claim has been '+status+' by the finder.';

    header.appendChild(namestatus);
    header.appendChild(sentence);

    let body=document.createElement('div');
    body.classList.add('card-body');
    

    let emailblock=document.createElement('div');
    emailblock.classList.add('d-flex','justify-content-between');
    emailblock.style.backgroundColor='#f3f5fd';
    emailblock.style.borderRadius='14px';
    emailblock.style.padding='20px';
    
    let email=document.createElement('div');
    
    let finderemailtext=document.createElement('p');
    finderemailtext.textContent='Finder’s email';
    finderemailtext.style.fontSize='17px';
    finderemailtext.style.fontWeight='400';
    finderemailtext.style.color='#4b4f6b';

    let finderemail=document.createElement('p');
    finderemail.style.fontSize='20px';
    finderemail.style.fontWeight='400';
    finderemail.style.color='#1c1a4a';
    finderemail.style.marginTop='8px';
    
    email.appendChild(finderemailtext);
    email.appendChild(finderemail);

    let maildiv=document.createElement('div');

    let mailtobtn=document.createElement('button');
    mailtobtn.textContent='Send Email';
    mailtobtn.style.fontSize='16px';
    mailtobtn.classList.add('btn','btn-warning');
    mailtobtn.style.Color='#1c1a4a';

    maildiv.appendChild(mailtobtn);

    emailblock.appendChild(email);
    emailblock.appendChild(maildiv);

    let advice=document.createElement('p');
    advice.textContent='Please contact the finder to arrange the item’s return.';
    advice.style.color='#4b4f6b';
    advice.style.fontSize='15px';
    advice.style.fontWeight='400';
    advice.style.marginTop='10px';



    body.appendChild(emailblock);
    body.appendChild(advice);

    let footer=document.createElement('div');
    footer.classList.add('card-footer');
    footer.style.backgroundColor='#ffffff';
    

    let returnbtn=document.createElement('button');
    returnbtn.classList.add('btn','btn-success');
    returnbtn.textContent='Mark as Returned';
    returnbtn.style.fontSize='16px';
    returnbtn.style.marginTop='12px';


    let returntext=document.createElement('p');
    returntext.textContent='Click only after you have the item back. This closes the report and removes it from public listings.';
    returntext.style.fontSize='14px';
    returntext.style.fontColor='#4b4f6b';
    returntext.style.fontWeight='400';
    returntext.style.marginTop='10px';

    footer.appendChild(returnbtn);
    footer.appendChild(returntext);

    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);

    column.appendChild(card);

    myclaims.appendChild(column);

}

// Sample
createClaim('Wallet','Accepted','talk2me@gmail.com');



