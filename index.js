require('dotenv').config()

async function getData() {
  const LSarrivalURL = process.env.CTAKEY

  try {
    const response = await fetch(LSarrivalURL);
    if (!response.ok) {
      throw new Error("Response status: ${response.status}");
    }
    const result = await response.json();
    let LStoDowntownTimes = []
    let eta = []
    let currentTime = new Date(result.ctatt.tmst)
    result.ctatt.eta.forEach((trainInfo) => {
      if (trainInfo.destNm == "Forest Park" || trainInfo.destNm == "UIC-Halsted" ) {
        LStoDowntownTimes.push(trainInfo.arrT)
      } 
    });
    for (i = LStoDowntownTimes.length; i > 0; i--) {
        let etatime = new Date(LStoDowntownTimes[i - 1])
        let etas = etatime - currentTime 
        eta.push(mstoMinutes(etas))
    }
    console.log(eta.reverse())

  } catch (error) {
    console.error(error);
  }
}

function mstoMinutes(time){
    let minutes = time / 60000
    return Math.round(minutes)
}
// fetch data every 10 seconds

setInterval(getData, 10000);
