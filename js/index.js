// ^ ### HTML Element

var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");

var sitesContainer = document.getElementById("sitesContainer");

// & ### App Variable

if (localStorage.getItem("websiteList") !== null) {
  var websiteList = JSON.parse(localStorage.getItem("websiteList"));
} else {
  var websiteList = [];
}

var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
var urlRegex = /^(https?:\/\/)?(www\.)?[a-z0-9]{3,}\.(com|net|org)$/;

// * ### Function

function addWebsite() {
  var isvalid =
    validate(nameRegex, siteNameInput) && validate(urlRegex, siteUrlInput);
  if (isvalid === true) {
    startHttp();
    var site = {
      name: siteNameInput.value,
      url: siteUrlInput.value,
    };
    websiteList.push(site);
    localStorage.setItem("websiteList", JSON.stringify(websiteList));
    displaySite(websiteList.length - 1);

    clearForm();
  } else {
    Swal.fire({
      title: "Site Name or Url is not valid, Please follow the rules below :",

      html: `
           <i class=" fa-regular fa-circle-right" style="color: #bb4120;"></i>  Site name must contain at least 3 characters <br>
           <i class="fa-regular fa-circle-right" style="color: #bb4120;"></i>  Site URL must be a valid one, 
            `,
      showCloseButton: true,
    });
  }
}

function displayAllSites() {  
  for (var i = 0; i < websiteList.length; i++) {
    displaySite(i);
  }
}

displayAllSites();

function displaySite(index) {
  var siteMarkup = `
<div class="pt-1"></div>
<div class="col-sm-3 ">${[index + 1]}</div>
<div class="col-sm-3">${websiteList[index].name}</div>

<div class="col-sm-3"> 
<button type="button" class=" visit rounded-2">
<a  href="${
    websiteList[index].url
  }" target="_blank"><i class="fa-solid fa-eye"></i>   Visit</a></button>
</div>

<div class="col-sm-3">
<button class="remove rounded-2  "  onclick="deleteSite(${index})" >
<i class="fa-solid fa-trash-can"></i>   Delete</button>
</div>

<div class="border-top"></div>
`;
  sitesContainer.innerHTML += siteMarkup;
}

function deleteSite(index) {
  websiteList.splice(index, 1);
  localStorage.setItem("websiteList", JSON.stringify(websiteList));
  sitesContainer.innerHTML = "";
  displayAllSites();
}

function validate(regex, input) {
  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
}
function clearForm() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
  siteNameInput.classList.remove("is-valid");
  siteUrlInput.classList.remove("is-valid");
}

function startHttp() {
  if (!/^(http|https)?:\/\//i.test(siteUrlInput.value)) {
    
    siteUrlInput.value = "https://" + siteUrlInput.value;
  }
}
