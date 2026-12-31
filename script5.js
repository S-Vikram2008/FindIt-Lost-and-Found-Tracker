const url = 'https://cxzdkhugyvuoshqiwgsr.supabase.co';
const key = 'sb_publishable_Sdg0BsBFtdr_bBYrW4Lk_g_cKKCB13J';
const supabaseclient = window.supabase.createClient(url, key);

let results=document.getElementById('results');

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

async function changestatus(stat,claim_id){
    const { data, error } = await supabaseclient
        .from('claims')
        .update({ status: stat })
        .eq('claim_id', claim_id);
    
    if (error){
        alertmodal("Unable to accept the request right now . Please try again Later ...",'❌');
        return null;
    }
    else{
        return true;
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


function createClaim(username,itemname,description,claimID,status)
{
    let card=document.createElement('div');
    card.classList.add('card');
    card.style.border='1px solid #dbe1f3';
    card.style.backgroundColor='#fff';
    card.style.borderRadius='10px';
    card.style.padding='20px';


    let cardheader=document.createElement('div');
    cardheader.classList.add('card-header');
    
    let owner=document.createElement('p');
    owner.innerHTML=`<span><b>${username}</b> has claimed your found item : <b>${itemname}</b></span>`;
    owner.style.fontSize='17px';
    owner.style.color='#1c2340';
    owner.style.lineHeight='1.5';

    cardheader.appendChild(owner);

    let cardbody=document.createElement('div');
    cardbody.classList.add('card-body');

    let sentence=document.createElement('p');
    sentence.textContent='Their proof of ownership:';
    sentence.style.color='#5d6480';
    sentence.style.fontSize='0.95rem';


    let descriptionblock=document.createElement('div');
    descriptionblock.textContent=description;
    descriptionblock.style.backgroundColor='#eef2fd';
    descriptionblock.style.borderLeft='3px solid #3b46b8';
    descriptionblock.style.padding='10px';
    descriptionblock.classList.add('mb-3');

    cardbody.appendChild(sentence);
    cardbody.appendChild(descriptionblock);


    let cardfooter=document.createElement('div');
    cardfooter.classList.add('text-end');
    

    let acceptbtn=document.createElement('button');
    acceptbtn.id='accept';
    acceptbtn.style.background='linear-gradient(160deg, #0a58ca, #5a32a3)';
    acceptbtn.classList.add('btn');
    acceptbtn.textContent='Accept Claim';
    acceptbtn.classList.add('text-white','mx-3');

    let declinebtn=document.createElement('button');
    declinebtn.id='decline';
    declinebtn.classList.add('btn','btn-outline-danger','bg-white');
    declinebtn.textContent='Decline';
    declinebtn.classList.add('text-danger');

    cardfooter.appendChild(acceptbtn);
    cardfooter.appendChild(declinebtn);

    card.appendChild(cardheader);
    card.appendChild(cardbody);
    card.appendChild(cardfooter);

    results.appendChild(card);

    acceptbtn.addEventListener("click",async function(){

        let success=await changestatus('Accepted',claimID);

        if (success)
        {
            acceptbtn.setAttribute('hidden','');
            declinebtn.setAttribute('hidden','');

            let approval=document.createElement('p');
            approval.textContent='Claim accepted';
            approval.classList.add('text-success');
            approval.style.fontSize='17px';
            approval.style.fontWeight='700';

            cardfooter.classList.remove('text-end');
            cardfooter.appendChild(approval);
            







        }

        
    })

    declinebtn.addEventListener("click",async function(){

        let success=await changestatus('Rejected',claimID);

        if (success)
        {
            acceptbtn.setAttribute('hidden','');
            declinebtn.setAttribute('hidden','');

            let approval=document.createElement('p');
            approval.textContent='Claim declined';
            approval.classList.add('text-danger');
            approval.style.fontSize='17px';
            approval.style.fontWeight='700';

            cardfooter.classList.remove('text-end');
            cardfooter.appendChild(approval);
        }
        
    })

    if (status=='Accepted' || status=='Rejected'){
        let approval=document.createElement('p');
        approval.textContent='Claim '+status;
        if (status=='Accepted'){
            approval.classList.add('text-success');
        }
        else{
            approval.classList.add('text-danger');
        }
        
        approval.style.fontSize='17px';
        approval.style.fontWeight='700';

        cardfooter.classList.remove('text-end');
        cardfooter.appendChild(approval);

        acceptbtn.setAttribute('hidden','');
        declinebtn.setAttribute('hidden','');
    }

}


async function fetchClaimDetails()
{
    const {data,error}=await supabaseclient.from('claims').select('username,item_name,description,claim_id,status').eq('recipient_id',await getUserID());

    if (error){
        alertmodal("Cannot fetch Claim requests right now . Please try again later ... ",'❌');
        return null;
    }
    else{
        return data;
    }

}

async function InitiateCardCreation(){
    let data=await fetchClaimDetails();
    if (data && data.length>0){

        for (const item of data){
            createClaim(item.username,item.item_name,item.description,item.claim_id,item.status);
        }
    }
}

InitiateCardCreation();




