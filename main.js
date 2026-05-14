import profileSettings from "./profileSettings.json" with { type: 'json'};

window.onload = () => {
  const avatarImg = profileSettings.avatar;
  const name  = profileSettings.name;
  const lastName = profileSettings.lastName;
  const description = profileSettings.description;
  const links = profileSettings.links;
  const socialLinks = profileSettings.socialLinks;
  
  const avatarEl = document.querySelector('.card-header__profile-img');
  const nameEl = document.querySelector('.card-header__name');
  const lastNameEl = document.querySelector('.card-header__last-name');  
  const descriptionEl = document.querySelector('.card-header__description');
  const cardLinksEl = document.querySelector('.card__links');
  const cardSocialLinksEl = document.querySelector('.card__social-links');

  avatarEl.src = avatarImg;
  avatarEl.alt = `Foto de perfil de ${name} ${lastName}`;
  nameEl.firstChild.textContent = name + " ";
  lastNameEl.textContent = lastName;
  nameEl.appendChild(lastNameEl);
  descriptionEl.textContent = description;

  links.forEach((link) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const span = document.createElement("span");
    
    a.textContent = link.title;
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer"

    a.appendChild(span);
    li.appendChild(a);
    cardLinksEl.appendChild(li);
  });

  socialLinks.forEach((link) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const img = document.createElement("img");

    img.src = `./public/${link.type}.svg`;
    img.alt = link.type;

    a.href = link.url;
    
    a.appendChild(img);
    li.appendChild(a);
    cardSocialLinksEl.appendChild(li);
  })


}