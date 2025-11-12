// access token
// 61f547c75a6a23e8611ec66e67c6eb47
// https://superheroapi.com/api/access-token
// working by cors ERROR
function searchHero() {
  const super_hero_name = document.getElementById("superheroname").value;
  const url = `https://superheroapi.com/api/61f547c75a6a23e8611ec66e67c6eb47/search/${super_hero_name}`;
  const heroImg = document.getElementById('super_hero_img');
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
        if(data.response ==="success"){
             console.log('Hero is  found');
             const apiImg = data.results[0].image.url;
             console.log(apiImg);
             console.log(heroImg);
             heroImg.src = proxyUrl;

        }else{
            console.log('Hero is not found');
        }
    
    })
    .catch((err) => console.error("Error fetching superhero data:", err));
}
