
const url = 'https://cxzdkhugyvuoshqiwgsr.supabase.co';
const key = 'sb_publishable_Sdg0BsBFtdr_bBYrW4Lk_g_cKKCB13J';
const supabaseclient = window.supabase.createClient(url, key);

const Gprovider = document.getElementById('Gprovider');

let form = document.getElementById('signup-form');

let msgmodal = document.getElementById('signup-message-modal');
let alreadytaken = document.getElementById('alreadytaken');
let sign = document.getElementById('sign');
let modalcontent = document.getElementById('modalcontent');
let modalsubcontent = document.getElementById('modalsubcontent');
let ongoing = document.getElementById('ongoing');

let spin = document.getElementById('spin');


function alertmodal(alertmsg, symbol) {

    let main = document.getElementById('signup-page');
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
    trybtn.textContent = 'Try Again';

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


async function InsertRecords(username, emailID, userid) {

    const { data, error } = await supabaseclient.from('users').insert(
        {
            user_id: userid,
            username: username,
            email: emailID
        });

    if (error) {
        alertmodal(error.message, '❌');
        return false;
    }
    else {
        return true;
    }
}


async function authenticate(emailID, username) {

    const { data, error } = await supabaseclient.auth.signUp({
        email: emailID,
        password: pwd.value
    });

    if (error) {

        sign.textContent = '!';
        sign.classList.add('text-danger');
        modalcontent.textContent = 'Sign Up Failed';
        modalsubcontent.textContent = error.message;
        ongoing.textContent = 'OK';

        const modal = new bootstrap.Modal(msgmodal);
        modal.show();

        ongoing.onclick = function () {
            modal.hide();
        };

    }
    else {

        let insertion = await InsertRecords(username, emailID, data.user.id);

        if (insertion) {

            sign.textContent = '✓';
            sign.classList.add('text-success');
            modalcontent.textContent = 'Sign Up Successful';
            modalsubcontent.textContent = 'Your account has been created successfully ... ';
            ongoing.textContent = 'Continue to Dashboard';

            const modal = new bootstrap.Modal(msgmodal);
            modal.show();

            form.reset();

            ongoing.onclick = function () {
                window.location.href = "dashboard.html";
            };
        }
    }
}


let bar = document.getElementById('bar');
let names = document.getElementById('name');
let email = document.getElementById('email');
let pwd = document.getElementById('pwd');
let strength = document.getElementById('strength');
let create = document.getElementById('create');

let emptyname = document.getElementById('emptyname');
let emptypwd = document.getElementById('emptypwd');
let emptyemail = document.getElementById('emptyemail');
let mismatch = document.getElementById('mismatch');


pwd.addEventListener("input", function () {

    let width = 0;
    let num;
    let upper;
    let lower;
    let flag;

    if (pwd.value.trim()) {

        emptypwd.setAttribute('hidden', '');
        emptypwd.classList.remove('border-danger');

        if (pwd.value.trim().length >= 8) {
            width += 25;
        }

        for (let i of pwd.value) {
            if (i >= '0' && i <= '9') {
                num = true;
                break;
            }
        }

        if (num == true) {
            if (width <= 75) {
                width += 25;
            }
        }

        for (let i of pwd.value) {
            if (i >= 'A' && i <= 'Z') {
                upper = true;
                break;
            }
        }

        if (upper == true) {
            if (width <= 75) {
                width += 25;
            }
        }

        for (let i of pwd.value) {
            if (i >= 'a' && i <= 'z') {
                lower = true;
                break;
            }
        }

        if (lower == true) {
            if (width <= 75) {
                width += 25;
            }
        }
    }

    bar.style.width = width + '%';

    if (width == 100) {
        bar.style.backgroundColor = '#198754';
        strength.textContent = 'Strong';
    }
    else if (width >= 75) {
        bar.style.backgroundColor = '#ffc107';
        strength.textContent = 'Good';
    }
    else if (width >= 50) {
        bar.style.backgroundColor = '#fd7e14';
        strength.textContent = 'Fair';
    }
    else {
        bar.style.backgroundColor = '#dc3545';
        strength.textContent = 'Weak';
    }
});


async function checkuser(username) {

    const { data, error } = await supabaseclient.from('users').select('username').eq('username', username);

    if (error) {
        alertmodal(error.message, '❌');
        return false;
    }

    if (data.length > 0) {
        return true;
    }
    else {
        return false;
    }
}


create.addEventListener("click", async function () {

    let emailId = email.value;
    let passwd = pwd.value;
    let confirmpasswd = confirmpwd.value;
    let username = names.value;
    let valid = true;

    if (emailId.trim() == '') {
        emptyemail.removeAttribute('hidden');
        email.classList.add('border-danger');
        valid = false;
    }
    else {
        emptyemail.setAttribute('hidden', '');
        email.classList.remove('border-danger');
    }

    if (passwd.trim() == '') {
        emptypwd.removeAttribute('hidden');
        pwd.classList.add('border-danger');
        valid = false;
    }
    else {
        emptypwd.setAttribute('hidden', '');
        pwd.classList.remove('border-danger');
    }

    if (username.trim() == '') {
        emptyname.removeAttribute('hidden');
        alreadytaken.setAttribute('hidden', '');
        names.classList.add('border-danger');
        valid = false;
    }
    else {
        emptyname.setAttribute('hidden', '');
        names.classList.remove('border-danger');

        if (await checkuser(username.trim())) {
            alreadytaken.removeAttribute('hidden');
            names.classList.add('border-warning');
            valid = false;
        }
        else {
            alreadytaken.setAttribute('hidden', '');
            names.classList.remove('border-warning');
        }
    }

    if ((passwd.trim() != confirmpasswd.trim()) || (confirmpasswd.trim() == '')) {
        mismatch.removeAttribute('hidden');
        confirmpwd.classList.add('border-danger');
        valid = false;
    }
    else {
        mismatch.setAttribute('hidden', '');
        mismatch.classList.remove('border-danger');
    }

    if (valid) {
        spin.removeAttribute('hidden');
        create.setAttribute('disabled', '');
        await authenticate(emailId, username);
        spin.setAttribute('hidden', '');
        create.removeAttribute('disabled');
    }
});
