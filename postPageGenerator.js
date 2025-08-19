class postPage {
	constructor(paragraphs, photos, containerId) {
		if (!Array.isArray(paragraphs) || !Array.isArray(photos) || typeof containerId != 'string') {
			console.error('When creating a postPage object paragraphs and photos have to be an array of strings and containerId a string');
			return;
		}
		
		this.paragraphs = paragraphs;
		this.photos = photos;
		this.containerId = containerId;
		
		this.generatePost();
	}
	
	generatePost() {
		const container = document.getElementById(this.containerId);
		if (!container) return;
			
		let maxLength = Math.max(this.paragraphs.length, this.photos.length);
		let html = '';
		
		for (let i = 0; i < maxLength; i++) {
			if (i < this.paragraphs.length) {
				html += `
					<p>${this.paragraphs[i]}</p>
				`;
			}
			
			if (i < this.photos.length) {
				html += `
					<img src="${this.photos[i]}">
				`;	
			}
		}
		
		container.innerHTML += html; 
	}
}

const brasovTrip = new postPage(
	[
		'This trip consisted of two beginner-level hikes and visit the city of Brasov. The first climb was on Tampa\'s peak. We had to choose between some trails with varying lengths and steepness, but we stumbled upon the one named Gabony\'s Steps. Climbing stairs sounded like the easiest way to reach the top. Unfortunately for us it was not, quite the opposite. That\'s the hardest way up you can take, but definetly the prettiest. The hike is totally worth it, because the views were amazing. Of course you can take the gondola, but where would be the fun in that?',
		'The second day started early in the morning because we had to go to Moeciu de Sus. The only way to get there was by car. Buses were so infrequent and we really could not afford to miss one. The hike itself started in the village center, right at the school, where an orange little man (the trail marker) was waiting to guide us up in the mountains. The climb was much easier than the one the day before. No one was tired when we reached the top so we truly enjoyed the views at maximum.',
		'Our adventure ended admiring Brasov\'s arhitecture and eating great traditional food in the city center. I advise anyone who\'s planning to visit Brasov to try the activities that we did. Byeee!'
	], 
	[
		'Images/brasovPanorama.jpg',
		'Images/transilvaniaAmphitheater.jpg'
	], 
	'brasov-trip'
); 

const mouseReview = new postPage(
	[	
		'The Logitech MX Anywhere 3S has been my go to mouse for a year now, and I must say it\'s been a pretty nice journey. The first things that caught my eye were the compact design and the sleek, modern look. Its small size allows me to take it with me and use it even in coffee shops. The materials are pretty nice feeling too and I can say that this mouse makes my tasks easier with its three programmable buttons.',
		'Another great feature is the MagSpeed scrolling wheel, which allows you to easily switch between free-flow scrolling and precise scrolling. Connectivity has also been solid. I primarily use the Bluetooth connection, but you can pair the Logitech MX Anywhere 3S with a Logi Bolt USB-A dongle. Unfortunately, the dongle has to be bought separately. The ability to pair with up to three devices and switch between them at the press of a button has been incredibly convenient, especially since I often jump between my MacBook and my Windows PC.',
		'To sum it up, the Logitech MX Anywhere 3S, along with its good battery life, has been a fantastic companion for my daily workflow.'
	],
	[
		'Images/mouseFirst.jpg',
		'Images/mouseSecond.jpg'
	],
	'mouse-review'
);