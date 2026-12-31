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


async function getEmailID(ID){
    const {data,error}=await supabaseclient.from('users').select('email').eq('user_id',ID).maybeSingle();
    if (error){
        alertmodal("Cannot fetch finder's email address right now . Please try again later ...");
        return '';
    }
    else{
        if (data==null ||data.email==null){
            return '';
        }
        else{
            return data.email;
        }
    }
      
}



let myclaims=document.getElementById('myclaims');
let heading=document.getElementById('heading');
heading.style.fontSize='32px';
heading.style.fontWeight='400';
heading.style.color='#1c1a4a';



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

async function createClaim(){

    let userID=await getUserID();
    const {data,error}=await supabaseclient.from('claims').select('item_name,status,recipient_id').eq('user_id',userID);

    if (error)
    {
        alertmodal("Cannot fetch claim history right now . Please try again later ... ",'❌');
        return [];
    }
    else{

        for (const item of data){

            let emailID=await getEmailID(item.recipient_id);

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
            itemName.textContent=item.item_name;
            itemName.style.fontSize='22px';
            itemName.style.fontWeight='400';
            itemName.style.color='#1c1a4a';

            let Status=document.createElement('badge');
            Status.classList.add('badge','rounded-pill');
            Status.style.fontSize='18px';
            Status.style.borderRadius='10px';
            Status.style.marginTop='20px';
            Status.textContent=item.status;

            if (item.status=='Accepted'){
                Status.style.color='#146c43';
                Status.style.backgroundColor='#e2f4ea';
            }
            else if (item.status=='Rejected'){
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
            sentence.textContent='Your claim has been '+item.status+' by the finder.';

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

            if (item.status=='Accepted'){
                finderemail.textContent=emailID;
                
            }
            else{
                finderemail.textContent='Not Provided yet';
            }
            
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
            mailtobtn.style.color='#1c1a4a';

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
            returntext.style.color='#4b4f6b';
            returntext.style.fontWeight='400';
            returntext.style.marginTop='10px';

            footer.appendChild(returnbtn);
            footer.appendChild(returntext);

            card.appendChild(header);
            card.appendChild(body);
            card.appendChild(footer);

            column.appendChild(card);

            myclaims.appendChild(column);

            mailtobtn.addEventListener("click",function(){
                if(emailID!=''){
                    window.location.href='mailto:'+emailID;
                }
            })
        }
    }

}

createClaim();







