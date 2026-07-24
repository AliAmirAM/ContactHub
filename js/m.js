var fname = document.getElementById('fname');
var phone = document.getElementById('phone');
var email = document.getElementById('email');
var address = document.getElementById('address');
var group = document.getElementById('group');
var note = document.getElementById('note');
var fav = document.getElementById('fav');
var eme = document.getElementById('eme');
var ser =document.getElementById('search')
// console.log(fav);

document.getElementById('addContantBtn').addEventListener('click', function () {
  document.getElementById('upContactButton').classList.add('d-none')
  document.getElementById('saveContactButton').classList.remove('d-none')   
})


// function checkBox(e) {
//     console.log(e);
    
//     let checkbox = document.getElementById(e.id);

//     if (checkbox.checked) {
//         console.log(`User checked the ${e.id} checkbox`);
//     } else {
//         console.log(`User did not check the ${e.id} checkbox`);
//     }
// }

contianerCrds = [];
var favtotal =0;
var emetotal =0;
function totalCon() {
    return document.getElementById('totalCount').innerHTML = contianerCrds.length;
}
function totalfav() {
  document.getElementById('favoriteCount').innerHTML = favtotal
}
function emefav() {
  document.getElementById('emergencyCount').innerHTML = emetotal
}

// totalCon()

if (localStorage.getItem('cards') != null) {
    contianerCrds = JSON.parse(localStorage.getItem('cards'))
    display()
    totalCon()
}
function addCont() {
if(validation(fname)&& validation(phone)&&validation(group)&&validation(email)&&validation(note)&&validation(address)){

    var crdCont = {
        nam: fname.value,
        pho: phone.value,
        mail: email.value,
        add: address.value,
        gro: group.value,
        not: note.value,
        favor: fav.checked,
        emer :eme.checked,
    }
    
    contianerCrds.push(crdCont)
    totalCon();
    localStorage.setItem('cards', JSON.stringify(contianerCrds))
  
  
  
    display();
  clearCard();
  resetValidation()
  
  bootstrap.Modal.getInstance(
    document.getElementById('contactModal')
  ).hide();
    }
}

function clearCard() {
    fname.value = null
    phone.value = null
    email.value = null
    address.value = null
    group.value = null
  note.value = null
  fav.checked = false
  eme.checked = false
}
// add fav
function favCard(i) {
 return `
  <div class="contact-main">
                  <div class="quick-avatar bg-success">
                    ${contianerCrds[i].nam.charAt(0)}
                  </div>
                  <div class="contact-copy">
                    <h2>${contianerCrds[i].nam}</h2>
                    <p>
                    ${contianerCrds[i].pho}
                    </p>
                  </div>
                </div>
  `
}
function emeCard(i) {
 return `
  <div class="contact-main">
                  <div class="quick-evatar bg-danger">
                    ${contianerCrds[i].nam.charAt(0)}
                  </div>
                  <div class="contact-copy">
                    <h2>${contianerCrds[i].nam}</h2>
                    <p>
                    ${contianerCrds[i].pho}
                    </p>
                  </div>
                </div>
  `
}

// -------------------------------------------------------------------------------------------
function createCards(i) {
    return `
    <div class="inner col-md-6 px-2">
              <article
                class="contact-card"
                
              >
                <div class="contact-main">
                  <div class="initial-avatar">
                    ${contianerCrds[i].nam.charAt(0)}
                    <i class="fa-solid fa-star badge-star d-none"></i
                    ><i
                      class="fa-solid fa-heart-circle-check badge-heart d-none"
                    ></i>
                  </div>
                  <div class="contact-copy">
                    <h2>${contianerCrds[i].nam}</h2>
                    <p>
                      <span class="detail-icon phone"
                        ><i class="fa-solid fa-phone"></i></span
                      >${contianerCrds[i].pho}
                    </p>
                  </div>
                </div>
                <div class="contact-info">
                  <p>
                    <span class="detail-icon email"
                      ><i class="fa-solid fa-envelope"></i></span
                    >${contianerCrds[i].mail}
                  </p>
                  <p>
                    <span class="detail-icon location"
                      ><i class="fa-solid fa-location-dot"></i></span
                    >${contianerCrds[i].add}
                  </p>
                  <div class="tags">
                    <span class="family">${contianerCrds[i].gro}</span
                    ><span class="urgent"
                      ><i class="fa-solid fa-heart-pulse"></i> Emergency</span
                    >
                  </div>
                </div>
                <footer class="contact-actions">
                  <div>
                    <button class="action call" aria-label="Call ali">
                      <i class="fa-solid fa-phone"></i></button
                    ><button class="action mail" aria-label="Email ali">
                      <i class="fa-solid fa-envelope"></i>
                    </button>
                  </div>
                  <div>
                    <button
                      id="favCardBtn"
                      onclick ="actiFav(${i})"
                      class="action star-toggle ${contianerCrds[i].favor ? 'active' : ''}"
                      aria-label="Toggle favorite"
                    >
                      <i class="fa-solid fa-star"></i></button
                    ><button
                      onclick ="emeFav(${i})"
                      class="action heart-toggle ${contianerCrds[i].emer ? 'active' : ''}"
                      aria-label="Toggle emergency"
                    >
                      <i class="fa-solid fa-heart-pulse"></i></button
                    ><button onclick="infoUp(${i})" data-bs-toggle="modal" data-bs-target="#contactModal" class="action edit" aria-label="Edit contact">
                      <i class="fa-solid fa-pen"></i></button
                    ><button  onclick="deleteCard(${i})" class="action delete" aria-label="Delete contact">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </footer>
              </article>
            </div>
    `
}
function actiFav(i) {
  if (contianerCrds[i].favor) {
    contianerCrds[i].favor = false
  } else {
    contianerCrds[i].favor = true
  }
  localStorage.setItem('cards', JSON.stringify(contianerCrds))
  display()
}
function emeFav(i) {
  if (contianerCrds[i].emer) {
    contianerCrds[i].emer = false
  } else {
    contianerCrds[i].emer = true
  }
  localStorage.setItem('cards', JSON.stringify(contianerCrds))
  display()
}

function display() {
  var dfav = 0;
  var deme = 0;
  var cards = ``
  var favCadrs=``
  var emCadrs=``
  for (var i = 0; i < contianerCrds.length; i++){
    cards += createCards(i)
    if (contianerCrds[i].favor == true) {
      favCadrs += favCard(i)
      dfav++
      console.log(dfav);
      
    }
    if (contianerCrds[i].emer == true) {
      emCadrs += emeCard(i)
      deme++
      console.log(deme);
    }
    }
  
  
  favtotal = dfav;
  emetotal = deme;
  totalfav()
  emefav()
    document.getElementById('favoriteList').innerHTML=favCadrs
    document.getElementById('emergencyList').innerHTML=emCadrs
    document.getElementById('contactList').innerHTML=cards
    
}

function deleteCard(del) {
    contianerCrds.splice(del, 1)
    localStorage.setItem('cards',JSON.stringify(contianerCrds))
    display()
    totalCon()
}
var updateIndex;
function infoUp(index) {
    updateIndex = index
    fname.value = contianerCrds[index].nam 
    phone.value = contianerCrds[index].pho
    email.value = contianerCrds[index].mail
    address.value = contianerCrds[index].add
    group.value = contianerCrds[index].gro
    note.value  = contianerCrds[index].not
    document.getElementById('upContactButton').classList.remove('d-none')
    document.getElementById('saveContactButton').classList.add('d-none')
}

function update() {
contianerCrds[updateIndex].nam= fname.value
contianerCrds[updateIndex].pho=phone.value
contianerCrds[updateIndex].mail=email.value
contianerCrds[updateIndex].add=address.value
contianerCrds[updateIndex].gro=group.value
contianerCrds[updateIndex].not = note.value 
contianerCrds[updateIndex].favor = fav.checked 
contianerCrds[updateIndex].emer = eme.checked 
  document.getElementById('upContactButton').classList.add('d-none')
  document.getElementById('saveContactButton').classList.remove('d-none')   
  display()
    
}

function search() {
    var cartona =``
    var find = ser.value
    for (var i = 0; i < contianerCrds.length;i++) {
        if (contianerCrds[i].nam.toLowerCase().includes(find.toLowerCase()) | contianerCrds[i].pho.includes(find) | contianerCrds[i].mail.toLowerCase().includes(find.toLowerCase())  ) {
        cartona += createCards(i)
        }
    }
    document.getElementById('contactList').innerHTML = cartona
}

var productRegex = {
    fname: /^[A-Z][a-z]{2,7}$/,
    phone: /^01[0125]\d{8}$/,
    group: /^(Family|Friends|Work|School|Others)$/,
    email:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    address:/^[a-z\d\s]{0,}$/i ,
    note:/^[a-z\d\s]{0,}$/i ,
}

function validation(x) {
  console.log(x);
  
   var isvalid = productRegex[x.id].test(x.value)
    
    const alert = x.parentElement.nextElementSibling;
    
    if (isvalid) {
        x.classList.add('is-valid')
        x.classList.remove('is-invalid')
        alert.classList.add('d-none')
    } else {
        x.classList.add('is-invalid')
        x.classList.remove('is-valid')
        alert.classList.remove('d-none')
        
        
    }

    return isvalid
}
function resetValidation() {
  document.querySelectorAll('#contactModal .form-control, #contactModal .form-select')
    .forEach((field) => {
      field.classList.remove('is-valid', 'is-invalid');
    });

  document.querySelectorAll('#contactModal .alert')
    .forEach((alert) => {
      alert.classList.add('d-none');
    });
}

function printHello() {
    console.log('Hello All World');
    
}

