
const url = 'https://cxzdkhugyvuoshqiwgsr.supabase.co';
const key = 'sb_publishable_Sdg0BsBFtdr_bBYrW4Lk_g_cKKCB13J';
const supabaseclient = window.supabase.createClient(url, key);

const form=document.getElementById('form');

const msgmodal=document.getElementById('msgmodal');

let sign=document.getElementById('sign');
let spin=document.getElementById('spin');

let modalcontent=document.getElementById('modalcontent');
let modalsubcontent=document.getElementById('modalsubcontent');
let ongoing=document.getElementById('ongoing');


function alertmodal(alertmsg,symbol)
{
    
   let main=document.getElementById('main');
   let modaldiv=document.createElement('div');
   modaldiv.classList.add('modal','fade');
   modaldiv.setAttribute('tabindex', '-1');

   let dialogdiv=document.createElement('div');
   dialogdiv.classList.add('modal-dialog','modal-dialog-centered');

   let contentdiv=document.createElement('div');
   contentdiv.classList.add('modal-content');
   contentdiv.style.borderRadius = "20px";

   let headerdiv=document.createElement('div');
   headerdiv.classList.add('modal-header');
   headerdiv.style.fontSize = "40px";
   headerdiv.style.fontWeight='700';

   let sign=document.createElement('p');
   sign.classList.add('mx-auto','text-danger');
   sign.textContent='❌';

   headerdiv.appendChild(sign);

   let bodydiv=document.createElement('div');
   bodydiv.classList.add('modal-body');

   let msg=document.createElement('p');
   msg.classList.add('text-center');
   msg.textContent=alertmsg;

   let trybtn=document.createElement('button');
   trybtn.classList.add('btn','btn-danger','text-white','mx-auto','d-block','w-100');
   trybtn.style.fontSize='17px';
   trybtn.style.borderRadius='20px';
   trybtn.style.fontWeight='700';
   trybtn.id='try-again-alert';
   trybtn.textContent='OK'

   bodydiv.appendChild(msg);
   bodydiv.appendChild(trybtn);

   contentdiv.appendChild(headerdiv);
   contentdiv.appendChild(bodydiv);

   dialogdiv.appendChild(contentdiv);

   modaldiv.appendChild(dialogdiv);

   main.appendChild(modaldiv);

   let alertmodal = new bootstrap.Modal(modaldiv);
   alertmodal.show();

   trybtn.onclick=function(){
        alertmodal.hide();
    }

   modaldiv.addEventListener('hidden.bs.modal', function() {
        alertmodal.dispose();
        modaldiv.remove();
    });

}



async function authenticate(mail,passwd){

        const {data,error}=await supabaseclient.auth.signInWithPassword({
            email:mail,
            password:passwd
        });

        if (error)
        {
            sign.textContent='!';
            sign.classList.add('text-danger');
            sign.classList.remove('text-success');
            modalcontent.textContent='Sign In Failed';
            modalsubcontent.textContent='Incorrect Email or password. Please try again.';
           
            ongoing.textContent='Try Again';

            modal.show();

            ongoing.onclick = function() {
                modal.hide();
            };
        }  
        
        else{
            sign.textContent='✓';
            sign.classList.add('text-success');
            sign.classList.remove('text-danger');
            modalcontent.textContent='Sign In Successful';
            modalsubcontent.textContent='Welcome back! You are now logged in.'
            ongoing.textContent='Continue to Dashboard';

            modal.show();

            form.reset();

            ongoing.onclick = function() {
                window.location.href='dashboard.html';
            };
        } 
     }


const modal = new bootstrap.Modal(msgmodal);
const Gprovider = document.getElementById('Gprovider');

async function googleprovider() {

    let redirecturl = window.location.origin;
    
    if (window.location.hostname == '127.0.0.1' ||
        window.location.hostname == 'localhost') {

        redirecturl += '/dashboard.html';
    }
    else{
        redirecturl+='/FindIt-Lost-and-Found-Tracker/dashboard.html';
    }
    
    const { data, error } = await supabaseclient.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: redirecturl,
            queryParams: {
                prompt: 'select_account'
            }
        }
    });

    if (error) {
        alertmodal(error.message, '❌');
    }
}

Gprovider.addEventListener("click", googleprovider);


// Form Validation 
let email=document.getElementById('email');
let pwd=document.getElementById('pwd');

let loginBtn=document.getElementById('login');

let emptyemail=document.getElementById('emptyemail');
let emptypwd=document.getElementById('emptypwd')

loginBtn.addEventListener("click",async function(){
    let valid=true;
    let mail=email.value;
    let passwd=pwd.value;


    if (mail.trim()==''){
        emptyemail.removeAttribute('hidden');
        email.classList.add('border-danger');
        valid=false;
    }
    else{
        
        emptyemail.setAttribute('hidden','');
        email.classList.remove('border-danger');
    }
    if (passwd.trim()==''){
        emptypwd.removeAttribute('hidden');
        pwd.classList.add('border-danger');
        valid=false;
    }
    else{
        
        emptypwd.setAttribute('hidden','');
        pwd.classList.remove('border-danger');
    }

    if (valid){
        spin.removeAttribute('hidden');
        loginBtn.setAttribute('disabled','');
        await authenticate(mail,passwd);
        spin.setAttribute('hidden','');
        loginBtn.removeAttribute('disabled');
    }

    

})

