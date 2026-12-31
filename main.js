document.addEventListener("DOMContentLoaded", function() {
function gameInit() {
let domGame = document.getElementById('game');
domGame.innerHTML='';
  
gameSettings = {
  gameBg : {
    width:1800,
    height:900,
  },
  scene : {
    width:1000,
    height:800,
  },
  walkBorder:50,
  floorBottom:100,
  enemsGap:5,
  enemyDeathDom:`
  <div style="opacity:1;left:0;top:0;" data-speed="1" class="blood-box"></div>
  <div style="opacity:0.9;left:30px;top:30px;" data-speed="2" class="blood-box"></div>
  <div style="opacity:0.5;left:80px;top:20px;" data-speed="3" class="blood-box"></div>
  <div style="opacity:0.8;left:50px;top:50px;" data-speed="1" class="blood-box"></div>
  <div style="opacity:0.7;left:10px;top:70px;" data-speed="2" class="blood-box"></div>
  <div style="opacity:0.9;left:5px;top:10px;" data-speed="3" class="blood-box"></div>
  `,
  maxEnemsOnSide:4,
  roomEnMin:6,
  roomEnMax:24,
  waveEnemsMin:4,
  waveEnemsMax:8,
  dropsVanishTime:150,
  dropsBlinkTime:75,
  dropsJumpimgStart:7,
  inventoryCols:5,
  inventoryGap:30,
  inventoryCellWidth:150,
  inventoryCellHeight:110,
  mapPointsMax:3,
startHeroWeaponsSet:['knife','machineGun'],
	consPreUseTimer: 30,
consPostUseTimer: 30,
}

heroSource = {
  maxHealth:1000,
  outerBoxWidth:80,
  outerBoxHeight:180,
  meleeHitBottom:140,
  meleeHitLeft:40,
  meleeCrouchHitBottom:60,
  rangedCrouchPointDecrease:60,
  domRangedWeaponTop:35,
  domRangedWeaponLeft:50,
  domMeleeWeaponTop:100,
  domMeleeWeaponLeft:-50,
  speed:10,
  direction:'toRight',
  crouchHeight:120,
  backStep:10,
  weaponsSet: [],
  consumables: [],
  alive:true,
}

weaponsSource = {
    hands:{
    type:'melee',
    name:'hands',
    hitWidth:20,
    hitHeight:20,
    hitBottom:10,
    damage:1000,//2,
    speed:8,
    pushDistance:3,
    pushSpeed:1,
    color:'violet',
        pic:`<div class="meele-wrapper">
    <div class="fist"></div>
    </div>`,
  },
  knife:{
    type:'melee',
    name:'knife',
    hitWidth:50,
    hitHeight:20,
    hitBottom:10,
    damage:1000,//5,
    speed:8,
    pushDistance:10,
    pushSpeed:2,
    durability:15,
    color:'gray',
    pic:`<div class="meele-wrapper">
    <div class="knife-handle"></div>
    <div class="knife-blade"></div>
    </div>`,
  },
  axe:{
    type:'melee',
    name:'axe',
    hitWidth:80,
    hitHeight:40,
    hitBottom:30,
    damage:1000,//15,
    speed:24,
    pushDistance:50,
    pushSpeed:10,
    durability:10,
    color:'violet',
    pic:`<div class="meele-wrapper">
    <div class="axe-handle"></div>
    <div class="axe-blade"></div>
    </div>`,
  },
  machete:{
    type:'melee',
    name:'machete',
    hitWidth:120,
    hitHeight:30,
    hitBottom:20,
    damage:1000,//10,
    speed:14,
    pushDistance:20,
    pushSpeed:2,
    durability:12,
    color:'blue',
    pic:`<div class="meele-wrapper">
    <div class="machete-handle"></div>
    <div class="machete-blade"></div>
    </div>`,
  },
  gun:{
    type:'ranged',
    name:'gun',
    damage:1000,//5,
    singleShotDelay:30,
    pushDistance:15,
    pushSpeed:2,
    clipMax:8,
    ammo:15,
    projSpeed:20,
    projWidth:10,
    reloadSpeed:30,
    accuracy:3,
    firingPointBottom:50,
    firingPointLeft:115,
    projClassName: 'bullet',
    pic:`
    <div class="gun-wrapper">
    <div class="gun-part-1"></div>
    <div class="gun-part-2"></div>
    </div>
    `,
  },
  rifle:{
    type:'ranged',
    name:'rifle',
    damage:1000,//10,
    singleShotDelay:20,
    pushDistance:60,
    pushSpeed:15,
    clipMax:6,
    ammo:8,
    projSpeed:50,
    projWidth:10,
    reloadSpeed:100,
    firingPointBottom:50,
    firingPointLeft:280,
    projClassName: 'bullet',
    pic:`
    <div class="gun-wrapper">
    <div class="rifle-part-1"></div>
    <div class="rifle-part-2"></div>
    <div class="rifle-part-3"></div>
    <div class="rifle-part-4"></div>
    <div class="rifle-part-5"></div>
    </div>
    `,
  },
  machineGun:{
    type:'ranged',
    name:'machineGun',
    damage:1000,//10,
    singleShotDelay:5,
    pushDistance:25,
    pushSpeed:5,
    clipMax:30,
    ammo:600,
    projSpeed:30,
    projWidth:10,
    reloadSpeed:55,
    accuracy:10,
    firingPointBottom:50,
    firingPointLeft:185,
    projClassName: 'bullet',
    pic:`
    <div class="gun-wrapper">
    <div class="machinegun-part-1"></div>
    <div class="machinegun-part-2"></div>
    <div class="machinegun-part-3"></div>
    </div>
    `,
  },
}

enemsSource = {
  'small':{
    name:'small',
	outerBoxWidth: 60,
	outerBoxHeight: 90,
    damage:5,
    speed:5,//25,
    health:5,//10,
    points:50,
    class:'enemy-small',
    color:'red',
    backStep:10,
    attackSpeed:10,
  },
  'small-2':{
    name:'small-2',
	outerBoxWidth: 50,
	outerBoxHeight: 100,
    damage:5,
    speed:4,//25,
    health:5,//10,
    points:60,
    class:'enemy-small-2',
    color:'#a5692a',
    backStep:10,
    attackSpeed:8,
  },
  'medium':{
    name:'medium',
   	outerBoxWidth: 50,
  	outerBoxHeight: 160,
    damage:10,
    speed:3,//15,
    health:15,
    points:100,
    class:'enemy-middle',
    color:'blue',
    backStep:15,
    attackSpeed:6,
  },
    'medium-2':{
    name:'medium-2',
   	outerBoxWidth: 70,
  	outerBoxHeight: 180,
    damage:15,
    speed:2,//15,
    health:25,
    points:115,
    class:'enemy-middle-2',
    color:'violet',
    backStep:15,
    attackSpeed:5,
  },
  'big':{
    name:'big',
    outerBoxWidth: 90,
	  outerBoxHeight: 210,
    damage:20,
    speed:1,//5,
    health:20,
    points:150,
    class:'enemy-big',
    color:'yellow',
    backStep:20,
    attackSpeed:4,
  },
  'big-2':{
    name:'big-2',
    outerBoxWidth: 120,
	  outerBoxHeight: 110,
    damage:20,
    speed:2,//5,
    health:20,
    points:180,
    class:'enemy-big-2',
    color:'gray',
    backStep:20,
    attackSpeed:3,
  },
}

dropsSource = {
  gun:{
    type:'weapon',
    name:'gun',
  width: 66,
  height: 43,
  },
  machineGun:{
    type:'weapon',
    name:'machineGun',
        width:136,
    height:62,
  },
  rifle:{
    type:'weapon',
    name:'rifle',
        width:231,
    height:52,
  },
  knife:{
    type:'weapon',
    name:'knife',
        width:51,
    height:16,
  },
  machete:{
    type:'weapon',
    name:'machete',
        width:121,
    height:21,
  },
  axe:{
    type:'weapon',
    name:'axe',
        width:81,
    height:41,
  },
  healt:{
    type:'consumable',
    name:'healt',
	literal: 'H',
    power:100,
    color:'red',
    width:30,
    height:80,
	  pic:`<div class="drop-item" style="box-shadow: blue 0px 0px 15px inset; width: 30px; height: 80px; border: 1px solid red; color: red;">Health Up</div>`,
  },
  speedUp:{
    type:'consumable',
    name:'speedUp',
	literal: 'S',
    power:3,
    color:'violet',
    width:30,
    height:80,
	  pic:`<div class="drop-item" style="box-shadow: blue 0px 0px 15px inset; width: 30px; height: 80px; border: 1px solid violet; color: violet;">Speed Up</div>`,
  },
  powerUp:{
    type:'consumable',
    name:'powerUp',
	literal: 'P',
    power:3,
    color:'blue',
    width:30,
    height:80,
	pic:`<div class="drop-item" style="box-shadow: blue 0px 0px 15px inset; width: 30px; height: 80px; border: 1px solid blue; color: blue;">Power Up</div>`,
  },
  armorUp:{
    type:'consumable',
    name:'armorUp',
	literal: 'A',
    power:3,
    color:'green',
    width:30,
    height:80,
	pic:`<div class="drop-item" style="box-shadow: blue 0px 0px 15px inset; width: 30px; height: 80px; border: 1px solid green; color: green;">Armor Up</div>`,
  },
  concentration:{
    type:'consumable',
    name:'concentration',
	literal: 'C',
    power:2,
    color:'yellow',
    width:30,
    height:80,
	pic:`<div class="drop-item" style="box-shadow: blue 0px 0px 15px inset; width: 30px; height: 80px; border: 1px solid yellow; color: yellow;">Concentration Up</div>`,
  },
   diamond:{
    type:'jewerly',
    name:'D',
    points:250,
    color:'blue',
    width:60,
    height:60,
   },
   necklace:{
    type:'jewerly',
    name:'J',
    points:200,
    color:'violet',
    width:50,
    height:50,
   },
   brilliant:{
    type:'jewerly',
    name:'B',
    points:25,
    color:'white',
    width:40,
    height:40,
   },
   coin:{
    type:'jewerly',
    name:'C',
    points:15,
    color:'yellow',
    width:30,
    height:30,
   }
}

gameState = {
  gameOver:false,
activeScreen:'startScreen',
	firstWeaponsSetPlaced:false,
  currentLevel:0,
  playerPoints:0,
  mapPointSections:[],
  mapPoints:[],
  currentMapPointCol:0,
  currentMapPointRow:0,
totalEnemsKilled:0,
totalAttacksDone:0,
}

let gameLevels = [
	{
	name:'Enter Point',
	gameStartingPoint:true,
	currentPoint:true,
	top:350,
	left:30,
	},
	{
	name:'Forest',
	dropsRandMass:['healt','diamond','necklace','brilliant','coin'], //['healt','concentration','speedUp','powerUp','armorUp','diamond','necklace','brilliant','coin'],
  enemsRandMass: ['small','small-2','medium','medium-2','big','big-2'],
  weaponsRandMass: ['gun','machineGun','rifle','knife','machete','axe'],
	newWeapons:[],
	unlocked:true,
	top:200,
	left:185,
	},
	{
	name:'Mines',
	dropsRandMass: ['healt','concentration','speedUp','powerUp','armorUp','diamond','necklace','brilliant','coin'],
  enemsRandMass: ['small'],
  weaponsRandMass: ['gun'],//['gun','machineGun','rifle','knife','machete','axe'],['machineGun','machineGun','machineGun']
		newWeapons:[],
	top:450,
	left:315,
	},
	{
	name:'Park',
	dropsRandMass: ['healt','concentration','speedUp','powerUp','armorUp','diamond','necklace','brilliant','coin'],
  enemsRandMass: ['medium-2'],
  weaponsRandMass: ['gun','machineGun','rifle','knife','machete','axe'],//['machineGun','machineGun','machineGun']
		newWeapons:[],
		top:70,
	left:400,
	},
	{
	name:'Basement',
	dropsRandMass: ['healt','concentration','speedUp','powerUp','armorUp','diamond','necklace','brilliant','coin'],
  enemsRandMass: ['big-2'],
  weaponsRandMass: ['gun','machineGun','rifle','knife','machete','axe'],//['machineGun','machineGun','machineGun']
		newWeapons:[],
	top:450,
	left:600,
	},
	{
	name:'Laboratory',
	dropsRandMass: ['healt','concentration','speedUp','powerUp','armorUp','diamond','necklace','brilliant','coin'],
  enemsRandMass: ['big'],
  weaponsRandMass: ['gun','machineGun','rifle','knife','machete','axe'],//['machineGun','machineGun','machineGun']
		newWeapons:[],
		top:100,
	left:700,
	},
	{
	name:'Exit Point',
	gameFinishingPoint:true,
	top:300,
	left:800,
	},
]

let currentRoom = {};
currentRoom.hero = Object.assign({}, heroSource);
currentRoom.hero.health = currentRoom.hero.maxHealth;
	
let currentRoomExample = {
  enems:[],
  drops:[],
  projectiles:[],
  currentProjId:1,
  currentDropId:1,
  enemsKilled:0,
  frameNumber:1,
  levelPoints:0,
}

//Function declarations
function getRandomIntInclusive(min, max) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min; //Максимум и минимум включаются
}
function sceneRender(){
  let crelBg = document.createElement('div');
  crelBg.id = 'gameBg';
  crelBg.style.width = gameSettings.gameBg.width+'px';
  crelBg.style.height = gameSettings.gameBg.height+'px';
  let crelScene = document.createElement('div');
  crelScene.id = 'scene';
  crelScene.style.width = gameSettings.scene.width+'px';
  crelScene.style.height = gameSettings.scene.height+'px';
  crelBg.append(crelScene);
  domGame.append(crelBg);
  domScene = document.getElementById('scene');
}
function heroRender(){
  let crelHero = document.createElement('div');
  crelHero.id = 'hero';
  crelHero.style.position = 'absolute';
  crelHero.style.width = currentRoom.hero.outerBoxWidth+'px';
  crelHero.style.height = currentRoom.hero.outerBoxHeight+'px';
  crelHero.style.left = currentRoom.hero.left+'px';
  crelHero.style.bottom = gameSettings.floorBottom+'px';
  crelHero.setAttribute('direction',currentRoom.hero.direction);

  let crelDirIndicator = document.createElement('div');
  crelDirIndicator.className = 'dir-indicator';
  crelHero.append(crelDirIndicator);
  domRoomWrapper.append(crelHero);
  domHero = document.getElementById('hero');
  renderWeapon();
}

function renderWeapon(){
    if(document.getElementById('weapon')!=null){
      document.getElementById('weapon').remove();
    }
    if(document.getElementById('ranged-weapon')!=null){
      document.getElementById('ranged-weapon').remove();
    }
    if(document.getElementById('consumable-in-hands')!=null){
      document.getElementById('consumable-in-hands').remove();
    }
    if(currentRoom.hero.weapon.type=='melee'){
    let crelWeapon = document.createElement('div');
    crelWeapon.id = 'weapon';
      crelWeapon.style.height = currentRoom.hero.weapon.hitHeight+'px';
    //crelWeapon.style.borderStyle = "solid"; 
    //crelWeapon.style.borderWidth = '1px';
    //crelWeapon.style.borderColor = currentRoom.hero.weapon.color;
    //crelWeapon.style.width = currentRoom.hero.weapon.hitWidth+'px';
    //crelWeapon.style.height = currentRoom.hero.weapon.hitHeight+'px';
    crelWeapon.innerHTML = currentRoom.hero.weapon.pic;
    crelWeapon.style.top=currentRoom.hero.domMeleeWeaponTop+'px';
    crelWeapon.style.left=currentRoom.hero.domMeleeWeaponLeft+'px';
    domHero.append(crelWeapon);
    domHeroWeapon = document.getElementById('weapon');
  } else if(currentRoom.hero.weapon.type=='ranged') {
      if(currentRoom.hero.weapon.pic){
        crelRangedWeapon = document.createElement('div');
        crelRangedWeapon.id = 'ranged-weapon';
        crelRangedWeapon.style.position = 'absolute';
        crelRangedWeapon.innerHTML = currentRoom.hero.weapon.pic;
        crelRangedWeapon.style.top = currentRoom.hero.domRangedWeaponTop+'px';
        crelRangedWeapon.style.left = currentRoom.hero.domRangedWeaponLeft+'px';
        domHero.append(crelRangedWeapon);
      }
  }  else if(currentRoom.hero.weapon.type=='consumable') {
      if(currentRoom.hero.weapon.pic){
        crelRangedWeapon = document.createElement('div');
        crelRangedWeapon.id = 'consumable-in-hands';
        crelRangedWeapon.style.position = 'absolute';
        crelRangedWeapon.innerHTML = currentRoom.hero.weapon.pic;
    crelRangedWeapon.style.top=currentRoom.hero.domMeleeWeaponTop+'px';
    crelRangedWeapon.style.left=currentRoom.hero.domMeleeWeaponLeft+'px';
        domHero.append(crelRangedWeapon);
      }
  }
}
function renderTotalPoints(){
let crelTotalPoints = document.createElement('div');
crelTotalPoints.id = 'total-points-bar';
crelTotalPoints.className = 'total-points-bar';
crelTotalPoints.innerHTML='Total score: <span id="total-points-number">'+gameState.playerPoints+'</span>';
domScene.append(crelTotalPoints);
}
function updateDomTotalPoints(){
document.getElementById('total-points-number').innerHTML=gameState.playerPoints;
}
function createAndRenderRoom(){
	Object.assign(currentRoom, currentRoomExample);
	console.log('currentRoom: ',currentRoom);
	//render RoomWrapper
    if(document.getElementById('room-wrapper')!=null){
    document.getElementById('room-wrapper').remove();
  	}
  let crelRoomWrapper = document.createElement('div');
  crelRoomWrapper.id = 'room-wrapper';
  crelRoomWrapper.style.width = gameSettings.scene.width+'px';
  crelRoomWrapper.style.height = gameSettings.scene.height+'px';
  domScene.append(crelRoomWrapper);
  domRoomWrapper = document.getElementById('room-wrapper');
//Текущая точка
  let currentPoint = gameState.mapPoints[gameState.currentMapPointCol][gameState.currentMapPointRow];
  //hero initialization
  
  currentRoom.hero.left = (gameSettings.scene.width/2)-(currentRoom.hero.outerBoxWidth/2);
  if(!gameState.firstWeaponsSetPlaced){//Самый начальный сет
//adding hands
  let hands = Object.assign({}, weaponsSource['hands']);

  currentRoom.hero.weaponsSet.push(hands);
  //room weapons set
  for(let i = 0;i<gameSettings.startHeroWeaponsSet.length;i++){
    let weapon = Object.assign({}, weaponsSource[gameSettings.startHeroWeaponsSet[i]]);
    currentRoom.hero.weaponsSet.push(weapon);
  }
  currentRoom.hero.weapon = currentRoom.hero.weaponsSet[1];
  currentRoom.hero.activeInvIndex = 1;
currentRoom.hero.activeInvType = 'weapon';
gameState.firstWeaponsSetPlaced = true;
  } //Самый начальный сет конец
  currentRoom.hero.singleShotDelay = 0;
  //currentRoom.hero.weapon.currentClipFill = currentRoom.hero.weapon.clipMax;

//create and render top bar
 
  
let crelRoomTopBar = document.createElement('div');
crelRoomTopBar.className = 'room-top-bar';

 let pointEnemsTypes = '';
    for(let e=0;e<currentPoint.rules.enemsTypes.length;e++){
      pointEnemsTypes+=currentPoint.rules.enemsTypes[e]+' ';
    }
    let pointWeaponsTypes = '';
    for(let e=0;e<currentPoint.rules.weaponsTypes.length;e++){
      pointWeaponsTypes+=currentPoint.rules.weaponsTypes[e]+' ';
    }

  
crelRoomTopBar.innerHTML = `
Col : `+gameState.currentMapPointCol+` Point : `+gameState.currentMapPointRow+`
<div>Enems types: <span style="color:gray">`+pointEnemsTypes+`</span></div> 
<div>Weapons types: <span style="color:gray">`+pointWeaponsTypes+`</span></div> 
<div>Enems:<span id="current-ens-killed" class="current-ens-killed">`+currentRoom.enemsKilled+`</span>/`+currentPoint.rules.enemsCount+`</div> 
level points: <span id="level-points-number">0</span>`;
domRoomWrapper.append(crelRoomTopBar); 

  
  heroRender();
  createAndRenderWave();
renderLevelPanel();

changeActiveScreen('roomScreen');
}

function changeActiveScreen(screen){
	gameState.activeScreen = screen;
	if(screen=='roomScreen'){
	document.querySelector('body').classList.add('room-is-active');
	} else if(document.querySelector('body').classList.contains('room-is-active')){
document.querySelector('body').classList.remove('room-is-active');
	}
}

function addActiveScreen(screenName) {
gameState.activeScreens.unshift(screenName);
}

function removeActiveScreen(screenName) {
	for(let i=0;i<gameState.activeScreens.length;i++){
		if(gameState.activeScreens[i]==screenName){
			gameState.activeScreens.splice(i,1);
		}
	}
}

function createAndRenderWave(){
  let currentPoint = gameState.mapPoints[gameState.currentMapPointCol][gameState.currentMapPointRow];
  let pointEnemsSet = currentPoint.rules.enemsObjects;
  let waveSize = getRandomIntInclusive(gameSettings.waveEnemsMin, gameSettings.waveEnemsMax);
  let waveEnemsSet = pointEnemsSet.splice(0,waveSize);
  console.log('waveEnemsSet: ',waveEnemsSet);
  let leftSideCounter = 0;
  let rightSideCounter = 0;
  let leftEnemsStartPoint = -100;
  let rightEnemsStartPoint = gameSettings.scene.width+100;
  for(let i=0;i<waveEnemsSet.length;i++){
  //single enemy starts
  waveEnemsSet[i].id = i;
  let randEnDirection = getRandomIntInclusive(0, 1);
  waveEnemsSet[i].bottom = gameSettings.floorBottom;
  if(!randEnDirection){
    if(leftSideCounter<gameSettings.maxEnemsOnSide){
      leftSideCounter++;
      waveEnemsSet[i].direction = 'toRight';
      waveEnemsSet[i].left = leftEnemsStartPoint-waveEnemsSet[i].outerBoxWidth;
      leftEnemsStartPoint-=+gameSettings.enemsGap+waveEnemsSet[i].outerBoxWidth;
    } else {
      rightSideCounter++;
      waveEnemsSet[i].direction = 'toLeft';
      waveEnemsSet[i].left = rightEnemsStartPoint;
      rightEnemsStartPoint+=waveEnemsSet[i].outerBoxWidth+gameSettings.enemsGap;
    }
  } else if(randEnDirection){
    if(rightSideCounter<gameSettings.maxEnemsOnSide){
      rightSideCounter++;
      waveEnemsSet[i].direction = 'toLeft';
      waveEnemsSet[i].left = rightEnemsStartPoint;
      rightEnemsStartPoint+=waveEnemsSet[i].outerBoxWidth+gameSettings.enemsGap;     
    } else {
      leftSideCounter++;
      waveEnemsSet[i].direction = 'toRight';
      waveEnemsSet[i].left = leftEnemsStartPoint-waveEnemsSet[i].outerBoxWidth;
      leftEnemsStartPoint-=+gameSettings.enemsGap+waveEnemsSet[i].outerBoxWidth;  
    }
  } 
}//single enemy ends
currentRoom.enems = waveEnemsSet.slice();
console.log('waveEnemsSet dirs and lefts: ',waveEnemsSet);
//Render wave
  for(let i=0;i<currentRoom.enems.length;i++){
    let crelEnemy = document.createElement('div');
    crelEnemy.className = 'enemy '+currentRoom.enems[i].class;
    crelEnemy.style.width = currentRoom.enems[i].outerBoxWidth+'px';
    crelEnemy.style.height = currentRoom.enems[i].outerBoxHeight+'px';
    crelEnemy.style.border='1px solid '+currentRoom.enems[i].color;
    crelEnemy.style.bottom = currentRoom.enems[i].bottom+'px';
    crelEnemy.style.left = currentRoom.enems[i].left+'px';
    crelEnemy.setAttribute('enemy-id',currentRoom.enems[i].id);
	crelEnemy.innerHTML+= '<div class="enemy-name">'+currentRoom.enems[i].name+'</div>';
    domRoomWrapper.append(crelEnemy);
  }
}

function autoReCreateWave(){
  let allEnsDead = true;
  for(let i=0;i<currentRoom.enems.length;i++){
    if(!currentRoom.enems[i].dead){
      allEnsDead = false;
      break;
    }
  }
  if(allEnsDead){
    createAndRenderWave();
  }
}

function heroAttacks() {
   if(currentRoom.hero.attackDowned){
   if(currentRoom.hero.activeInvType=='weapon'){
     
     if(currentRoom.hero.weapon.type=='melee'){
       meeleWeaponAttack(currentRoom.hero.weapon);
     } else if (currentRoom.hero.weapon.type=='ranged') {
       rangedWeaponAttack(currentRoom.hero.weapon);
     }
   } else if(currentRoom.hero.activeInvType=='consumable') {
		useConsumable();
   }

} else if(currentRoom.hero.weapon && !currentRoom.hero.attackDowned && currentRoom.hero.weapon.type=='ranged') {
currentRoom.hero.freeze = false;
   }
}   

function useConsumable() {
if(!currentRoom.hero.freeze){
currentRoom.hero.freeze = true;
}
if(!document.getElementById('consumable-in-hands').hasAttribute('preuse-timer')){	
document.getElementById('consumable-in-hands').setAttribute('preuse-timer',gameSettings.consPreUseTimer);
document.getElementById('consumable-in-hands').setAttribute('postuse-timer',gameSettings.consPostUseTimer);
document.getElementById('consumable-in-hands').classList.add('cons-phase-1');
}	
}

function consumTimersChange() {
if(document.getElementById('consumable-in-hands')!=null) {
	let domConsumable = document.getElementById('consumable-in-hands');
	if(+domConsumable.getAttribute('preuse-timer')>0) {
		let timer = +domConsumable.getAttribute('preuse-timer');
		timer--;
		domConsumable.setAttribute('preuse-timer',timer);
	} else if(+domConsumable.getAttribute('preuse-timer')==0 && domConsumable.classList.contains('cons-phase-1')) {
domConsumable.classList.remove('cons-phase-1');
domConsumable.classList.add('cons-phase-2');
		//применение начало
let crelConsumUsageLayer = document.createElement('div');
crelConsumUsageLayer.className='consum-usage-layer';
crelConsumUsageLayer.innerHTML = 'Healt increase +100';
crelConsumUsageLayer.setAttribute('fade-out',0.1);
crelConsumUsageLayer.style.opacity=1;
domRoomWrapper.append(crelConsumUsageLayer);

	currentRoom.hero.health+=100;
    if(currentRoom.hero.health>currentRoom.hero.maxHealth){
      currentRoom.hero.health=currentRoom.hero.maxHealth;
    }
		updateHealthBar();
		//применение конец
	} else if(+domConsumable.getAttribute('postuse-timer')>0 && domConsumable.classList.contains('cons-phase-2')) {
let timer = +domConsumable.getAttribute('postuse-timer');
		timer--;
		domConsumable.setAttribute('postuse-timer',timer);
	} else if(+domConsumable.getAttribute('postuse-timer')==0 && domConsumable.classList.contains('cons-phase-2')) {
		//consumUse final
		if(currentRoom.hero.consumables[currentRoom.hero.activeInvIndex].quantity==1){
document.getElementById('consumable-in-hands').remove();
		currentRoom.hero.consumables.splice(currentRoom.hero.activeInvIndex,1);
		currentRoom.hero.activeInvType = 'weapon';
			changeWeapon(0);
		} else if(currentRoom.hero.consumables[currentRoom.hero.activeInvIndex].quantity>1){
	currentRoom.hero.consumables[currentRoom.hero.activeInvIndex].quantity--;
domConsumable.classList.remove('cons-phase-2');
document.getElementById('consumable-in-hands').removeAttribute('preuse-timer',gameSettings.consPreUseTimer);
document.getElementById('consumable-in-hands').removeAttribute('postuse-timer',gameSettings.consPostUseTimer);
		}
		currentRoom.hero.freeze = false;
	}
}
}

function rangedWeaponAttack(weapon) {
	if(!currentRoom.hero.freeze){
currentRoom.hero.freeze = true;
}
   //console.log('ranged attack');
  if(currentRoom.hero.weapon.ammo && !currentRoom.hero.singleShotDelay /*&& currentRoom.hero.weapon.currentClipFill>0*/){
    //console.log('shot');
    let projectileLeft;
    let projectileBottom;
    if(currentRoom.hero.direction=='toRight'){
      projectileLeft =currentRoom.hero.left+currentRoom.hero.weapon.firingPointLeft;
    } else if(currentRoom.hero.direction=='toLeft'){
      projectileLeft =currentRoom.hero.left+currentRoom.hero.outerBoxWidth-currentRoom.hero.weapon.firingPointLeft-currentRoom.hero.weapon.projWidth;
    }
    if(currentRoom.hero.crouchPushed) {
      projectileBottom = gameSettings.floorBottom+currentRoom.hero.outerBoxHeight-currentRoom.hero.weapon.firingPointBottom-currentRoom.hero.rangedCrouchPointDecrease;
    } else {
      projectileBottom = gameSettings.floorBottom+currentRoom.hero.outerBoxHeight-currentRoom.hero.weapon.firingPointBottom;
    }
    let currProjObj = { 
        id:currentRoom.currentProjId,
        direction:currentRoom.hero.direction,
        left:projectileLeft,
        bottom:projectileBottom,
        damage:currentRoom.hero.weapon.damage,
        speed:currentRoom.hero.weapon.projSpeed,
        projWidth:currentRoom.hero.weapon.projWidth,
        pushDistance:currentRoom.hero.weapon.pushDistance,
      pushSpeed:currentRoom.hero.weapon.pushSpeed,
      justCreated:true,
      };
    if(currentRoom.hero.weapon.accuracy){
      let projAccuracy = getRandomIntInclusive(1, currentRoom.hero.weapon.accuracy);
      let shiftDirRand = getRandomIntInclusive(0, 1);
      let shiftDir;
      if(shiftDirRand){
        shiftDir = 'toBottom';
      } else {
        shiftDir = 'toTop';
      }
      currProjObj.projAccuracy = projAccuracy;
      currProjObj.shiftDir = shiftDir;
    }
    currentRoom.projectiles.push(currProjObj);
    //ammo decr
    currentRoom.hero.weapon.ammo--;
    updateWeaponBar();
    //render Projectile
    let crelProjectile = document.createElement('div');
    crelProjectile.className = 'projectile '+ currentRoom.hero.weapon.projClassName;
    crelProjectile.setAttribute('projectile-id',currentRoom.currentProjId);
    crelProjectile.style.width = currentRoom.hero.weapon.projWidth+'px';
    crelProjectile.style.height = currentRoom.hero.weapon.projWidth+'px';
    crelProjectile.style.left = projectileLeft+'px';
    crelProjectile.style.bottom = projectileBottom+'px';
    currentRoom.hero.singleShotDelay = currentRoom.hero.weapon.singleShotDelay;
    domRoomWrapper.append(crelProjectile);
    currentRoom.currentProjId++;
  }
} 

function meeleWeaponAttack(weapon) {
if(!currentRoom.hero.meleeRolls){
currentRoom.hero.meleeRolls = true;
currentRoom.hero.freeze = true;
}
}

function rollMelee(){
  if(currentRoom.hero.meleeRolls){
  
  if(!currentRoom.hero.meleeStage && !currentRoom.hero.meleeStageSpeed){
    currentRoom.hero.meleeStage = 1;
    currentRoom.hero.meleeStageSpeed = currentRoom.hero.weapon.speed/2;
    domHeroWeapon.style.top = '0';
    domHeroWeapon.style.transform ="rotate(-135deg)";
  } else if(currentRoom.hero.meleeStage==1 && !currentRoom.hero.meleeStageSpeed) {
    currentRoom.hero.meleeStage = 2;
    currentRoom.hero.meleeStageSpeed = currentRoom.hero.weapon.speed/2;
    domHeroWeapon.style.top = '-20px';
    domHeroWeapon.style.left = '50px';
    domHeroWeapon.style.transform ="rotate(-105deg)";
  } else if(currentRoom.hero.meleeStage==2 && !currentRoom.hero.meleeStageSpeed) {
    //hit
    currentRoom.hero.meleeStage = 3;
    currentRoom.hero.meleeStageSpeed = currentRoom.hero.weapon.speed/2;
    domHeroWeapon.style.top='auto';
     if(currentRoom.hero.crouchPushed) {
    domHeroWeapon.style.bottom = currentRoom.hero.meleeCrouchHitBottom-currentRoom.hero.weapon.hitBottom+'px';
     } else {
        domHeroWeapon.style.bottom = currentRoom.hero.meleeHitBottom-currentRoom.hero.weapon.hitBottom+'px';
     }
    domHeroWeapon.style.left = (currentRoom.hero.outerBoxWidth+currentRoom.hero.meleeHitLeft)+'px';
    domHeroWeapon.style.transform = 'none';
    //enemyCollision
    currentRoom.frontEnemyLeftEdge = 'empty';
    currentRoom.frontEnemyRightEdge = 'empty'
    currentRoom.frontEnemyPosition = 'empty';
    if(currentRoom.hero.crouchPushed) {
      currentRoom.hero.meleeBottomEdge=currentRoom.hero.meleeCrouchHitBottom-currentRoom.hero.weapon.hitBottom;
    } else {
      currentRoom.hero.meleeBottomEdge=currentRoom.hero.meleeHitBottom-currentRoom.hero.weapon.hitBottom;
    }
    //ensMelCollision
    for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
       if(currentRoom.hero.direction=='toLeft' && singleEn.direction=='toRight' && !singleEn.dead){
          if(singleEn.left+singleEn.outerBoxWidth> currentRoom.hero.left-currentRoom.hero.meleeHitLeft-currentRoom.hero.weapon.hitWidth && currentRoom.hero.meleeBottomEdge<singleEn.outerBoxHeight){
             if(currentRoom.frontEnemyLeftEdge == 'empty'){
            currentRoom.frontEnemyLeftEdge = singleEn.left+singleEn.outerBoxWidth;
            currentRoom.frontEnemyPosition = b;
         } else if(singleEn.left+singleEn.outerBoxWidth>currentRoom.frontEnemyLeftEdge){
           currentRoom.frontEnemyLeftEdge = singleEn.left+singleEn.outerBoxWidth;
           currentRoom.frontEnemyPosition = b;
         }
            //hitEnemy(b);

          }
       } else if(currentRoom.hero.direction=='toRight' && singleEn.direction=='toLeft' && !singleEn.dead){
         if(singleEn.left<currentRoom.hero.left+currentRoom.hero.outerBoxWidth+currentRoom.hero.meleeHitLeft+currentRoom.hero.weapon.hitWidth && currentRoom.hero.meleeBottomEdge<singleEn.outerBoxHeight){
           if(currentRoom.frontEnemyRightEdge == 'empty'){
            currentRoom.frontEnemyRightEdge = singleEn.left;
            currentRoom.frontEnemyPosition = b;
         } else if(singleEn.left<currentRoom.frontEnemyRightEdge){
           currentRoom.frontEnemyRightEdge = singleEn.left;
           currentRoom.frontEnemyPosition = b;
         }    
           //hitEnemy(b);

         }
       }
    }//ensMelCollisionEnds
    hitEnemy(currentRoom.frontEnemyPosition);  
  }
  else if(currentRoom.hero.meleeStage==3 && !currentRoom.hero.meleeStageSpeed) {
    currentRoom.hero.meleeStage = 0;
    currentRoom.hero.meleeStageSpeed = currentRoom.hero.weapon.speed/2;
    domHeroWeapon.style.top=currentRoom.hero.domMeleeWeaponTop+'px';
    domHeroWeapon.style.left=currentRoom.hero.domMeleeWeaponLeft+'px';
    domHeroWeapon.style.removeProperty('transform');
    currentRoom.hero.meleeRolls = false;
	currentRoom.hero.freeze = false;
  }

  if(currentRoom.hero.meleeStageSpeed){
currentRoom.hero.meleeStageSpeed--;
  }
  }
}

function fadeOut() {
  let fadeOutCollection = document.querySelectorAll('[fade-out]');
  for (let i=0;i<fadeOutCollection.length;i++) {
   let fadeSpeed = +fadeOutCollection[i].getAttribute('fade-out');
    if(+fadeOutCollection[i].style.opacity>0){
  		fadeOutCollection[i].style.opacity = +fadeOutCollection[i].style.opacity-fadeSpeed;
      } else if(+fadeOutCollection[i].style.opacity==0 || +fadeOutCollection[i].style.opacity<0){
      fadeOutCollection[i].remove();
      }
  }
}
function fadeIn() {
  let fadeInCollection = document.querySelectorAll('[fade-in]');
  for (let i=0;i<fadeInCollection.length;i++) {
   let fadeSpeed = +fadeInCollection[i].getAttribute('fade-in');
    if(+fadeInCollection[i].style.opacity<1){
  		fadeInCollection[i].style.opacity = +fadeInCollection[i].style.opacity+fadeSpeed;
      }
  }
}

function floatTop(){
let floatTopCollection = document.querySelectorAll('[float-top]');
  for (let i=0;i<floatTopCollection.length;i++) {
	let floatSpeed = +floatTopCollection[i].getAttribute('float-top');
	  let endPoint = +floatTopCollection[i].getAttribute('float-end');
    if(parseInt(floatTopCollection[i].style.top)>endPoint){
  		floatTopCollection[i].style.top = parseInt(floatTopCollection[i].style.top)-floatSpeed+'px';
      }
  }
}

function floatDown(){
let floatDownCollection = document.querySelectorAll('[float-down]');
  for (let i=0;i<floatDownCollection.length;i++) {
	let floatSpeed = +floatDownCollection[i].getAttribute('float-down');
	  let endPoint = +floatDownCollection[i].getAttribute('float-end');
    if(parseInt(floatDownCollection[i].style.top)<endPoint){
  		floatDownCollection[i].style.top = parseInt(floatDownCollection[i].style.top)+floatSpeed+'px';
      }
  }
}
function globalTimers(){
	fadeOut();
fadeIn();
floatTop();
floatDown();

blinking();
}
function inRoomTimers(){
if(!gameState.gamePaused){

heroWalking();
heroAttacks();
moveProjectiles();
projectilesCollision();
moveEnemies();
dropsCollision();
	
    currentRoom.frameNumber++;
  
  if(currentRoom.hero.singleShotDelay>0){
    currentRoom.hero.singleShotDelay--;
  }

	


rollMelee();
  
  let enHittedCollection = document.querySelectorAll('[en-hitted]');
  for (let i=0;i<enHittedCollection.length;i++) {
   let opacity = +enHittedCollection[i].style.opacity;
    if(opacity<1 && enHittedCollection[i].getAttribute('en-hitted')){
  enHittedCollection[i].style.opacity = opacity+0.1;
      } else if(opacity==1){
      //enHittedCollection[i].setAttribute('en-hitted',false);
      enHittedCollection[i].removeAttribute('en-hitted');
}
  }
  //enemPushing
if(currentRoom.enems) {
 for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
      if(singleEn.pushed>0){
        if(singleEn.direction=='toLeft'){
          singleEn.left++;
          singleEn.pushed--;
        } else if(singleEn.direction=='toRight'){
          singleEn.left--;
          singleEn.pushed--;
        }
      } else if(singleEn.pushed==0){
        delete singleEn.pushed;
      }
 }
}

  //damageLayers
  let damageLayers = document.getElementsByClassName('damage-layer');
  for (let i=0;i<damageLayers.length;i++) {
    let opacity = +damageLayers[i].style.opacity;
    if(opacity>0){
      opacity-=0.1;
      damageLayers[i].style.opacity =opacity;
    } else if(opacity==0) {
      damageLayers[i].remove();
    }
  }


  //deathAnimation
  let deathAnimsCollection = document.getElementsByClassName('death-animation-wrapper');
   for (let i=0;i<deathAnimsCollection.length;i++) {
let singleWrapper = deathAnimsCollection[i];
let boxesCollection = singleWrapper.getElementsByClassName('blood-box');

  let allFaded;
  for (let i=0;i<boxesCollection.length;i++) {
    allFaded =true;
    let singleBbox = boxesCollection[i];
   let speed = +singleBbox.getAttribute('data-speed');
    let opacityDecr;
    let topDecr;
    if(speed==1){
      opacityDecr = 0.05;
      topDecr = 1;
    } else if(speed==2) {
      opacityDecr = 0.07;
      topDecr = 2;
    } else if(speed==3) {
      opacityDecr = 0.1;
      topDecr = 3;
    }
    if(+singleBbox.style.opacity>0){
  singleBbox.style.opacity=+singleBbox.style.opacity-opacityDecr;
  singleBbox.style.top=parseInt(singleBbox.style.top)+topDecr+'px';
  }
if(+singleBbox.style.opacity>0){
   allFaded =false;
  }
     
  }


if(allFaded){
  singleWrapper.remove();
}
     
   }

  //drops fall

    let dropsCollection = document.getElementsByClassName('drop-item');
   for (let i=0;i<dropsCollection.length;i++) {
        let singleDrop = dropsCollection[i];
        if(parseInt(singleDrop.style.bottom)>gameSettings.floorBottom && singleDrop.getAttribute('data-direction')=='down'){
          //down
          singleDrop.style.bottom = parseInt(singleDrop.style.bottom)-10+'px';
        } else if(singleDrop.getAttribute('data-jump')>0 && singleDrop.getAttribute('data-direction')=='up'){
          //up
          singleDrop.style.bottom = parseInt(singleDrop.style.bottom)+10+'px';
          let jump = +singleDrop.getAttribute('data-jump');
          jump--;
          singleDrop.setAttribute('data-jump',jump);
        }
     //if hits floor
        if(parseInt(singleDrop.style.bottom)<gameSettings.floorBottom+1){
          singleDrop.style.bottom = gameSettings.floorBottom+'px';
        if(+singleDrop.getAttribute('data-jump')>0){
         // console.log('Fires');
          singleDrop.setAttribute('data-direction','up');
        }
        }
     //if hits jump edge
          if(singleDrop.getAttribute('data-jump')<1){
            let limiter = singleDrop.getAttribute('jump-limiter');
            limiter-=1;
            singleDrop.setAttribute('jump-limiter',limiter);
            singleDrop.setAttribute('data-jump',singleDrop.getAttribute('jump-limiter'));
            singleDrop.setAttribute('data-direction','down');
          }
   }

  //blinking and vanish
	if(currentRoom.drops){
  for (let i=0;i<currentRoom.drops.length;i++) {
      let singleDrop = currentRoom.drops[i];
      let singleDomDrop = document.querySelector('.drop-item[data-id="'+singleDrop.id+'"]');
    if(singleDrop.vanishTime>0){
      singleDrop.vanishTime--;
      singleDomDrop.setAttribute('vanish',singleDrop.vanishTime);
    } else if(singleDrop.vanishTime==0){
      singleDomDrop.remove();
      currentRoom.drops.splice(i,1);
      i--;
	checkIfStageCleared();
    }
    //blink
    if(singleDrop.blinkTime>0){
      singleDrop.blinkTime--;
      singleDomDrop.setAttribute('blink',singleDrop.blinkTime);
    } else if(singleDrop.blinkTime==0 && !singleDomDrop.hasAttribute('blink-dir')){
      singleDomDrop.setAttribute('blink-dir','decr');
    } else if(singleDrop.blinkTime==0 && singleDomDrop.hasAttribute('blink-dir')){
      //blink starts
      if(singleDomDrop.getAttribute('blink-dir')=='decr' && +singleDomDrop.style.opacity>0.2){
        singleDomDrop.style.opacity = +singleDomDrop.style.opacity-0.1;
        if(+singleDomDrop.style.opacity==0.2){
          singleDomDrop.setAttribute('blink-dir','incr');
        }
      } else if(singleDomDrop.getAttribute('blink-dir')=='incr' && +singleDomDrop.style.opacity<1){
        singleDomDrop.style.opacity = +singleDomDrop.style.opacity+0.1;
        if(+singleDomDrop.style.opacity==1){
          singleDomDrop.setAttribute('blink-dir','decr');
        }
      }
    }
  }
}
consumTimersChange();
}


	
}// timers ends

function moveProjectiles() {
if(currentRoom.projectiles){
  if(currentRoom.projectiles.length){
    for(let i=0;i<currentRoom.projectiles.length;i++){
      if(currentRoom.projectiles[i].justCreated){
        delete currentRoom.projectiles[i].justCreated;
      } else {
      if(currentRoom.projectiles[i].direction=='toRight'){
      // projToRight
        currentRoom.projectiles[i].left+=currentRoom.hero.weapon.projSpeed;
      } else if(currentRoom.projectiles[i].direction=='toLeft'){
      // projToLeft 
        currentRoom.projectiles[i].left-=currentRoom.hero.weapon.projSpeed;
      }
      document.querySelector('[projectile-id="'+currentRoom.projectiles[i].id+'"]').style.left= currentRoom.projectiles[i].left+'px';
        if(currentRoom.projectiles[i].projAccuracy && currentRoom.frameNumber%currentRoom.projectiles[i].projAccuracy==0){
          if(currentRoom.projectiles[i].shiftDir=='toTop'){
          currentRoom.projectiles[i].bottom+=4;
          } else if(currentRoom.projectiles[i].shiftDir=='toBottom'){
          currentRoom.projectiles[i].bottom-=4;
          }
          document.querySelector('[projectile-id="'+currentRoom.projectiles[i].id+'"]').style.bottom= currentRoom.projectiles[i].bottom+'px';
        }
        //delete outscene projectile
        if(currentRoom.projectiles[i].left>gameSettings.scene.width || currentRoom.projectiles[i].left+currentRoom.hero.weapon.projWidth<1){
          document.querySelector('[projectile-id="'+currentRoom.projectiles[i].id+'"]').remove();
          currentRoom.projectiles.splice(i,1);
          i--;
        }  
    }
    }
}
}
}







function projectilesCollision(){
    if(currentRoom.projectiles){
    for(let i=0;i<currentRoom.projectiles.length;i++){
      let proj = currentRoom.projectiles[i];
      if(proj.direction=='toLeft'){
      // projToLeft
//let frontEn = currentRoom.enems[currentRoom.frontEnemyLeft.massPosition];
 for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
   if(singleEn.direction=='toRight' && !singleEn.dead && singleEn.left<currentRoom.hero.left+currentRoom.hero.outerBoxWidth-currentRoom.hero.weapon.firingPointLeft){
if(proj.left<singleEn.left+singleEn.outerBoxWidth && proj.bottom-proj.projWidth<gameSettings.floorBottom+singleEn.outerBoxHeight && currentRoom.projectiles.length){
  hitEnemy(b,i);
            //console.log('enems after hit',currentRoom.enems);
            document.querySelector('[projectile-id="'+currentRoom.projectiles[i].id+'"]').remove();
            currentRoom.projectiles.splice(i,1);
            i--;
            }
 }
      }
      } else if(currentRoom.projectiles[i].direction=='toRight'){
      // projToLeft 
  for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
   if(singleEn.direction=='toLeft' && !singleEn.dead && singleEn.left+singleEn.outerBoxWidth>currentRoom.hero.left+currentRoom.hero.weapon.firingPointLeft){
if(proj.left>singleEn.left && proj.bottom-proj.projWidth<gameSettings.floorBottom+singleEn.outerBoxHeight && currentRoom.projectiles.length){
  hitEnemy(b,i);
  //console.log('enems after hit',currentRoom.enems);
            document.querySelector('[projectile-id="'+currentRoom.projectiles[i].id+'"]').remove();
            currentRoom.projectiles.splice(i,1);
            i--;
            }
 }
      }       
      }
    }
}
}

function hitEnemy(b,i){
  if(b!='empty'){
if(currentRoom.hero.weapon.durability){
           currentRoom.hero.weapon.durability--;
           if(currentRoom.hero.weapon.durability==0){
             currentRoom.hero.weaponsSet.splice(currentRoom.hero.activeInvIndex,1);
             changeWeapon(0);
			   currentRoom.hero.activeInvIndex = 0;
           } else {
           updateWeaponBar();
           }
  }
    
  let proj;
  let singleEn = currentRoom.enems[b];
  if(typeof(i)=='undefined'){
  singleEn.pushed = currentRoom.hero.weapon.pushDistance;
  singleEn.pushedSpeed = currentRoom.hero.weapon.pushSpeed;
  } else {
    proj = currentRoom.projectiles[i];
    singleEn.pushed = proj.pushDistance;
    singleEn.pushedSpeed = proj.pushSpeed;
  }
  let hitEffect = document.createElement('div');
  hitEffect.className = 'blood-shot';
  hitEffect.style.opacity = 1;
  if(typeof(i)=='undefined'){
 hitEffect.style.bottom = gameSettings.floorBottom+currentRoom.hero.meleeBottomEdge+'px';
  } else {
      hitEffect.style.bottom = proj.bottom+'px';
  }
  if(singleEn.direction=='toRight'){
    hitEffect.style.left = singleEn.left+singleEn.outerBoxWidth+'px';
  } else if(singleEn.direction=='toLeft'){
    hitEffect.style.left = singleEn.left+'px';
  }
  hitEffect.setAttribute('fade-out',0.1);
  domRoomWrapper.append(hitEffect);
  document.querySelector('[enemy-id="'+singleEn.id+'"]').setAttribute('en-hitted',true);
  document.querySelector('[enemy-id="'+singleEn.id+'"]').style.opacity = 0.2;
  singleEn.health-=currentRoom.hero.weapon.damage;
  if(singleEn.health<1){
	//enemy death starts
    document.querySelector('[enemy-id="'+singleEn.id+'"]').remove();
    singleEn.dead = true;
    currentRoom.enemsKilled++;
	gameState.totalEnemsKilled++;
    document.getElementById('current-ens-killed').innerHTML=currentRoom.enemsKilled;
    //enemy-drop-start
	if(singleEn.drop){
    let currentDropObj = Object.assign({}, singleEn.drop);
    currentDropObj.id=currentRoom.currentDropId;
    currentDropObj.left = singleEn.left+(singleEn.outerBoxWidth/2)-(singleEn.drop.width/2);
    if(currentDropObj.left<gameSettings.walkBorder){
      currentDropObj.left=gameSettings.walkBorder;
    } else if(currentDropObj.left+currentDropObj.width>gameSettings.scene.width-gameSettings.walkBorder){
      currentDropObj.left=gameSettings.scene.width-gameSettings.walkBorder-currentDropObj.width;
    }
    currentDropObj.blinkTime = gameSettings.dropsBlinkTime;
    currentDropObj.vanishTime = gameSettings.dropsVanishTime;
    currentRoom.drops.push(currentDropObj);
    //render Drop
    let crelDropItem = document.createElement('div');
    crelDropItem.className = 'drop-item';
    crelDropItem.setAttribute('data-id',currentRoom.currentDropId);
    crelDropItem.setAttribute('data-jump',gameSettings.dropsJumpimgStart);
    crelDropItem.setAttribute('jump-limiter',gameSettings.dropsJumpimgStart);
    crelDropItem.setAttribute('data-direction','down');
    crelDropItem.style.opacity=1;
    crelDropItem.style.position='absolute';
	crelDropItem.style.boxShadow='inset 0 0 15px '+singleEn.drop.color;
    crelDropItem.style.width = singleEn.drop.width+'px';
    crelDropItem.style.height = singleEn.drop.height+'px';
    crelDropItem.style.bottom=gameSettings.floorBottom+singleEn.outerBoxHeight-singleEn.drop.height+'px';
    crelDropItem.style.left=currentDropObj.left+'px';

    if(currentDropObj.type=='weapon'){
		crelDropItem.classList.add('weapon-drop');
    crelDropItem.style.color = 'white';
      crelDropItem.innerHTML = weaponsSource[currentDropObj.name].pic;
    } else {
          crelDropItem.style.border = '1px solid '+singleEn.drop.color;
    crelDropItem.style.color = singleEn.drop.color;
      crelDropItem.append(singleEn.drop.name);
    }
    domRoomWrapper.append(crelDropItem);
    currentRoom.currentDropId++;
	} //end if
    //drop-end
	checkAndUnlockPoints();
    let crelDeadAnim = document.createElement('div');
    crelDeadAnim.className = 'death-animation-wrapper';
    crelDeadAnim.style.position = 'absolute';
    crelDeadAnim.style.width = '80px';
    crelDeadAnim.style.height = '10px';
    crelDeadAnim.style.bottom = gameSettings.floorBottom+singleEn.outerBoxHeight-10+'px';
    crelDeadAnim.style.left = singleEn.left+'px';
    crelDeadAnim.innerHTML=gameSettings.enemyDeathDom;
    domRoomWrapper.append(crelDeadAnim);
    autoReCreateWave();
  }
}
}
    
function moveEnemies(){
	if(currentRoom.enems){
  for(let i=0;i<currentRoom.enems.length;i++){
        if(!currentRoom.enems[i].dead){
      let singleEn = currentRoom.enems[i];
      let domEn =  document.querySelector('[enemy-id="'+singleEn.id+'"]');
      if(singleEn.direction == 'toRight' && !singleEn.dead){
         //moves to Right



       if(domEn.hasAttribute('attack-timer') && +domEn.getAttribute('attack-timer')>0) {
          let attackTimer = +domEn.getAttribute('attack-timer');
          attackTimer--;
        if(attackTimer==0) {
        //attack starts
          domEn.removeAttribute('attack-timer');
          if(singleEn.left+singleEn.outerBoxWidth==currentRoom.hero.left){
          currentRoom.hero.health-=singleEn.damage;
          renderDamageLayer();
          updateHealthBar();
          if(currentRoom.hero.health<1){
            gameOver();
          }
          }
        //attack ends
        } else {
          domEn.setAttribute('attack-timer',attackTimer);  
        }
        }
        if(domEn.hasAttribute('pushed') && +domEn.getAttribute('pushed')>0) {
          singleEn.left-=singleEn.pushedSpeed;
          let pushed = +domEn.getAttribute('pushed');
          pushed-=singleEn.pushedSpeed;
          domEn.setAttribute('pushed',pushed);
        }
        if(domEn.hasAttribute('pushed') && +domEn.getAttribute('pushed')<1) {
          domEn.removeAttribute('pushed');
          delete singleEn.pushed;
          delete singleEn.pushedSpeed;
        }
        if(singleEn.pushed && !domEn.hasAttribute('pushed')){
          domEn.setAttribute('pushed',singleEn.pushed);
        }
        if(singleEn.left+singleEn.outerBoxWidth+singleEn.speed<currentRoom.hero.left && !domEn.hasAttribute('pushed')){
          //простое движение
           singleEn.left += singleEn.speed;
        } else if(singleEn.left+singleEn.outerBoxWidth+singleEn.speed>currentRoom.hero.left || singleEn.left+singleEn.outerBoxWidth+singleEn.speed==currentRoom.hero.left){
          //столкновение
          singleEn.left=currentRoom.hero.left-singleEn.outerBoxWidth;
          if(!domEn.hasAttribute('attack-timer')){
          domEn.setAttribute('attack-timer',singleEn.attackSpeed);
          }
        } 



    
      } else if(singleEn.direction == 'toLeft' && !singleEn.dead){
        //moves to Left



       if(domEn.hasAttribute('attack-timer') && +domEn.getAttribute('attack-timer')>0) {
          let attackTimer = +domEn.getAttribute('attack-timer');
          attackTimer--;
        if(attackTimer==0) {
        //attack starts
          domEn.removeAttribute('attack-timer');
          if(singleEn.left==currentRoom.hero.left+currentRoom.hero.outerBoxWidth){
          currentRoom.hero.health-=singleEn.damage;
          renderDamageLayer();
          updateHealthBar();
          if(currentRoom.hero.health<1){
            gameOver();
          }
          }
        //attack ends
        } else {
          domEn.setAttribute('attack-timer',attackTimer);  
        }
        }
        if(domEn.hasAttribute('pushed') && +domEn.getAttribute('pushed')>0) {
          singleEn.left+=singleEn.pushedSpeed;
          let pushed = +domEn.getAttribute('pushed');
          pushed-=singleEn.pushedSpeed;
          domEn.setAttribute('pushed',pushed);
        }
        if(domEn.hasAttribute('pushed') && +domEn.getAttribute('pushed')<1) {
          domEn.removeAttribute('pushed');
          delete singleEn.pushed;
          delete singleEn.pushedSpeed;
        }
        if(singleEn.pushed && !domEn.hasAttribute('pushed')){
          domEn.setAttribute('pushed',singleEn.pushed);
        }
        if(singleEn.left-singleEn.speed>currentRoom.hero.left+currentRoom.hero.outerBoxWidth && !domEn.hasAttribute('pushed')){
          //простое движение
           singleEn.left -= singleEn.speed;
        } else if(singleEn.left-singleEn.speed<currentRoom.hero.left+currentRoom.hero.outerBoxWidth || singleEn.left-singleEn.speed==currentRoom.hero.left+currentRoom.hero.outerBoxWidth){
          //столкновение
          singleEn.left=currentRoom.hero.left+currentRoom.hero.outerBoxWidth;
          if(!domEn.hasAttribute('attack-timer')){
          domEn.setAttribute('attack-timer',singleEn.attackSpeed);
          }
        } 








  
      }
    domEn.style.left = singleEn.left+'px';
  }
  }
	}
}//move enems ends

function dropsCollision(){
	if(currentRoom.drops){
   for (let i=0;i<currentRoom.drops.length;i++) {
        singleDrop = currentRoom.drops[i];
        if(currentRoom.hero.direction=='toRight'){
          if(currentRoom.hero.left+currentRoom.hero.outerBoxWidth>singleDrop.left && singleDrop.left+singleDrop.width>currentRoom.hero.left+currentRoom.hero.outerBoxWidth){
            document.querySelector('.drop-item[data-id="'+singleDrop.id+'"]').remove();
            dropPickingResult(i);
            currentRoom.drops.splice(i,1);
            i--;
            let pickUpEffect = document.createElement('div');
            pickUpEffect.className = 'pick-up-layer';
            pickUpEffect.setAttribute('fade-out',0.1);
            pickUpEffect.style.opacity = 1;
            domRoomWrapper.append(pickUpEffect);
            checkIfStageCleared();
          }
        } else if(currentRoom.hero.direction=='toLeft'){
            if(currentRoom.hero.left<singleDrop.left+singleDrop.width && singleDrop.left<currentRoom.hero.left){
            document.querySelector('.drop-item[data-id="'+singleDrop.id+'"]').remove();
            dropPickingResult(i);  
            currentRoom.drops.splice(i,1);
            i--;
            let pickUpEffect = document.createElement('div');
            pickUpEffect.className = 'pick-up-layer';
            pickUpEffect.setAttribute('fade-out',0.1);
            pickUpEffect.style.opacity = 1;
            domRoomWrapper.append(pickUpEffect);
            checkIfStageCleared();
          }
        }
   }
}
}

function dropPickingResult(i){
  let singleDrop = currentRoom.drops[i];
  if(singleDrop.type=='consumable'){
		  //consumable starts
    /* Готовый код лечения
	currentRoom.hero.health+=singleDrop.power;
    if(currentRoom.hero.health>currentRoom.hero.maxHealth){
      currentRoom.hero.health=currentRoom.hero.maxHealth;
	  updateHealthBar();
    }*/
let consumableMatched = false;
for(let i=0;i<currentRoom.hero.consumables.length;i++){
	if(currentRoom.hero.consumables[i].name==singleDrop.name){
	consumableMatched = true;
	currentRoom.hero.consumables[i].quantity++;
	break;
	}
}
	if (!consumableMatched) {
	let pickedConsumObj = Object.assign({}, dropsSource[singleDrop.name]);
	pickedConsumObj.quantity =1;
	currentRoom.hero.consumables.push(pickedConsumObj);
	}	  

console.log('currentRoom.hero.consumables',currentRoom.hero.consumables);
	  //consumable ends
  } else if (singleDrop.type=='jewerly'){
    currentRoom.levelPoints+=singleDrop.points;
	gameState.playerPoints+=singleDrop.points;
	updateDomTotalPoints();
    document.getElementById('level-points-number').innerHTML = currentRoom.levelPoints;
  } else if(singleDrop.type=='weapon'){
    let pickedWeaponObj = Object.assign({}, weaponsSource[singleDrop.name]);
    let weaponMatched = false;
    for(let i=0;i<currentRoom.hero.weaponsSet.length;i++){
      if(currentRoom.hero.weaponsSet[i].name==pickedWeaponObj.name){
        if(pickedWeaponObj.type=='ranged'){
          currentRoom.hero.weaponsSet[i].ammo+=pickedWeaponObj.ammo;
        } else if(pickedWeaponObj.type=='melee') {
          currentRoom.hero.weaponsSet[i].durability=pickedWeaponObj.durability;
        }
        weaponMatched = true;
        break;
      }
    }
    if(!weaponMatched){
       currentRoom.hero.weaponsSet.push(pickedWeaponObj);
      if(currentRoom.hero.weaponsSet.length==2){
		  //auto weapon change to first
        changeWeapon(1);
        currentRoom.hero.activeInvIndex = 1;
      }
     
    }
    
    //console.log('weaponsSet',currentRoom.hero.weaponsSet);
  }
}
  
function gameOver(){
clearInterval(nIntervId);
let elGameOverWrapp = document.createElement('div');
elGameOverWrapp.className= 'game-over-wrap';
elGameOverWrapp.innerHTML = `
<button id="game-over-reset-btn" class="game-over-reset-btn">Try again</button>
`;
domRoomWrapper.append(elGameOverWrapp);
document.getElementById('game-over-reset-btn').addEventListener('click',gameInit);
}
  
function roomFinished(){
	let crelSuccessWrapp = document.createElement('div');
	crelSuccessWrapp.className= 'room-finished-wrap';
	crelSuccessWrapp.id= 'room-finished-wrap';
	crelSuccessWrapp.style.opacity= 0;
	//crelSuccessWrapp.style.top= '100px';
	crelSuccessWrapp.setAttribute('fade-in',0.05);
	//crelSuccessWrapp.setAttribute('float-down',5);
	//crelSuccessWrapp.setAttribute('float-end',700);
	crelSuccessWrapp.innerHTML = `
	<div class="success-title">Stage cleared!</div>
	<div class="success-points">Room points`+currentRoom.levelPoints+`</div>
	<button id="room-map-btn" class="room-map-btn">Open map (M)</button>
	`;
	domRoomWrapper.append(crelSuccessWrapp);
	gameState.roomIsActive = false;
	document.getElementById('room-map-btn').addEventListener('click',
	function(){
		document.getElementById('room-finished-wrap').remove();
		toggleMap();
	}
	);
	changeActiveScreen('roomFinishedScreen');
}
  
function levelEndPointsCalc(){

}


  

//Кнопки
function keydown(e) {
  //Нажатие
	if (e.keyCode == 68 && !currentRoom.hero.walkRightPushed) {
		currentRoom.hero.walkRightPushed = true;

	}
	if (e.keyCode == 65 && !currentRoom.hero.walkLeftPushed) {
		currentRoom.hero.walkLeftPushed = true;

	}
	if (e.keyCode == 83 && !currentRoom.hero.crouchPushed) {
		currentRoom.hero.crouchPushed = true;

	}
	if (e.keyCode == 87 && !currentRoom.hero.walkUpPushed) {
		currentRoom.hero.walkUpPushed = true;

	}
	if (e.keyCode == 70) {
		//F | show weaponSelect
		currentRoom.hero.weaponSelect = true;
		renderWeaponSelect();
	}
	if (e.keyCode == 77) {
		//M | Toggle Map
    toggleMap();
	}
	if (e.keyCode == 78) {
		//N | Toggle Region Map
    toggleRegionMap(doPause=true);
	}
	if (e.keyCode == 80) {
	//P | pause
	pauseGame();
	}
}
function keyup(e) {
  //Отжатие
	if (e.keyCode == 68) {
		currentRoom.hero.walkRightPushed = false;

	}
	if (e.keyCode == 65) {
		currentRoom.hero.walkLeftPushed = false;

	}
	if (e.keyCode == 83) {
		currentRoom.hero.crouchPushed = false;

	}
	if (e.keyCode == 87) {
		currentRoom.hero.walkUpPushed = false;
	}
  if (e.keyCode == 70) {
	  //F | hide weaponSelect
		currentRoom.hero.weaponSelect = false;
	  changeActiveScreen('roomScreen');
	if(document.getElementById('weapon-select-box')!=null){
    document.getElementById('weapon-select-box').remove();
    pauseGame();
	}
	}
}  

  
function heroWalking(){
if(document.getElementById('hero')!=null){
  //changing direction
  if(currentRoom.hero.walkRightPushed && currentRoom.hero.direction != 'toRight'){
        currentRoom.hero.direction = 'toRight';
        domHero.setAttribute('direction',currentRoom.hero.direction);
  }
  if(currentRoom.hero.walkLeftPushed && currentRoom.hero.direction != 'toLeft'){
        currentRoom.hero.direction = 'toLeft';
        domHero.setAttribute('direction',currentRoom.hero.direction);
  }
  //moves toRight
   if(currentRoom.hero.walkRightPushed && !currentRoom.hero.crouchPushed && !currentRoom.hero.freeze){
    currentRoom.frontEnemyRightEdge = 'empty';
      for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
      if(singleEn.direction=='toLeft' && !singleEn.dead){
        if(currentRoom.frontEnemyRightEdge == 'empty'){
            currentRoom.frontEnemyRightEdge = singleEn.left;
         } else if(singleEn.left<currentRoom.frontEnemyRightEdge){
           currentRoom.frontEnemyRightEdge = singleEn.left;
         }
      }
      }

    if(currentRoom.hero.left+currentRoom.hero.outerBoxWidth+currentRoom.hero.speed>currentRoom.frontEnemyRightEdge && currentRoom.frontEnemyRightEdge<gameSettings.scene.width-gameSettings.walkBorder+1 && currentRoom.frontEnemyRightEdge != 'empty'){
    currentRoom.hero.left = currentRoom.frontEnemyRightEdge-currentRoom.hero.outerBoxWidth;
    }
    else if(currentRoom.hero.left+currentRoom.hero.outerBoxWidth+currentRoom.hero.speed>gameSettings.scene.width-gameSettings.walkBorder) {
      currentRoom.hero.left = gameSettings.scene.width-gameSettings.walkBorder-currentRoom.hero.outerBoxWidth;
    } 
    else {
    currentRoom.hero.left += currentRoom.hero.speed;
    }
    domHero.style.left=currentRoom.hero.left+'px';
  }
  //moves toLeft
  if(currentRoom.hero.walkLeftPushed && !currentRoom.hero.crouchPushed && !currentRoom.hero.freeze){
    currentRoom.frontEnemyLeftEdge = 'empty';
      for(let b=0;b<currentRoom.enems.length;b++){
      let singleEn = currentRoom.enems[b];
      if(singleEn.direction=='toRight' && !singleEn.dead){
        if(currentRoom.frontEnemyLeftEdge == 'empty'){
            currentRoom.frontEnemyLeftEdge = singleEn.left+singleEn.outerBoxWidth;
         } else if(singleEn.left+singleEn.outerBoxWidth>currentRoom.frontEnemyLeftEdge){
           currentRoom.frontEnemyLeftEdge = singleEn.left+singleEn.outerBoxWidth;
         }
      }
      }

    if(currentRoom.hero.left-currentRoom.hero.speed<currentRoom.frontEnemyLeftEdge && currentRoom.frontEnemyLeftEdge>gameSettings.walkBorder-1 && currentRoom.frontEnemyLeftEdge != 'empty'){
    currentRoom.hero.left = currentRoom.frontEnemyLeftEdge;
    }
    else if(currentRoom.hero.left-currentRoom.hero.speed<gameSettings.walkBorder) {
      currentRoom.hero.left = gameSettings.walkBorder;
    } 
    else {
    currentRoom.hero.left -= currentRoom.hero.speed;
    }
    domHero.style.left=currentRoom.hero.left+'px';
  }
  //crouching
  if(currentRoom.hero.crouchPushed){
    domHero.style.height = currentRoom.hero.crouchHeight+'px';
  }
  if(!currentRoom.hero.crouchPushed && +domHero.style.height != currentRoom.outerBoxHeight){
    domHero.style.height = currentRoom.hero.outerBoxHeight+'px';
  }
}
}

function renderDamageLayer(){
  let crelDamageLayer = document.createElement('div');
crelDamageLayer.className = 'damage-layer';
crelDamageLayer.style.opacity = 1;
domRoomWrapper.append(crelDamageLayer);
}

function renderLevelPanel(){
 

 

  
let crelLevelPanel = document.createElement('div');
crelLevelPanel.id = 'level-panel';
crelLevelPanel.style.left = '15px';
crelLevelPanel.style.top = gameSettings.scene.height-gameSettings.floorBottom+15+'px';
crelLevelPanel.style.right = '15px';
crelLevelPanel.style.bottom = '15px';





let crelWeaponBar = document.createElement('div');
crelWeaponBar.id = 'weapon-bar';

crelLevelPanel.append(crelWeaponBar);



  
domRoomWrapper.append(crelLevelPanel);
domLevelPanel = document.getElementById('level-panel');
renderHealthBar();
updateWeaponBar();
}
  
function renderHealthBar(){
 let crelHealthBar = document.createElement('div');
crelHealthBar.className = 'hero-health-bar';
 let crelHealthBarFiller = document.createElement('div');
crelHealthBarFiller.className = 'hero-health-bar__filler';
crelHealthBarFiller.style.width = countPercent(currentRoom.hero.health,currentRoom.hero.maxHealth)+'%';
crelHealthBar.innerHTML = '<div class="hero-health-bar__numbers"><span id="hero-current-health">'+currentRoom.hero.health+'/'+currentRoom.hero.maxHealth+'</span></div>';
crelHealthBar.append(crelHealthBarFiller);
domLevelPanel.append(crelHealthBar);
domHealthBarFiller = document.querySelector('.hero-health-bar__filler');
}
  
function countPercent(smaller,bigger) {
  return (smaller/bigger)*100;
}
  
function updateHealthBar(){
  domHealthBarFiller.style.width = countPercent(currentRoom.hero.health,currentRoom.hero.maxHealth)+'%';
  document.getElementById('hero-current-health').innerHTML = currentRoom.hero.health+'/'+currentRoom.hero.maxHealth;
}

function changeWeapon(activeInvIndex){
if(currentRoom.hero.activeInvType=='weapon'){
  currentRoom.hero.weapon = currentRoom.hero.weaponsSet[activeInvIndex];
} else if(currentRoom.hero.activeInvType=='consumable') {
currentRoom.hero.weapon = currentRoom.hero.consumables[activeInvIndex];
}
  renderWeapon();
  updateWeaponBar();
  //console.log('currentRoom.hero.weapon',currentRoom.hero.weapon);
}

function updateWeaponBar(){
    let weaponName = currentRoom.hero.weapon.name;
    let weaponQuant;
    if(currentRoom.hero.weapon.type=='ranged'){
      weaponQuant = currentRoom.hero.weapon.ammo;
    } else if(currentRoom.hero.weapon.durability){
      weaponQuant = currentRoom.hero.weapon.durability;
    }
    document.getElementById('weapon-bar').innerHTML='<span>'+weaponName+'</span>';
    if(currentRoom.hero.weapon.type=="ranged" || currentRoom.hero.weapon.durability){
      document.getElementById('weapon-bar').innerHTML+='<span>'+weaponQuant+'</span>';
    }
}

  function renderWeaponSelect(){
    if(!gameState.gamePaused && document.getElementById('weapon-select-box')==null){
	changeActiveScreen('weaponSelectScreen');
    pauseGame();
    let crelWeaponSelectWrap = document.createElement('div');
    crelWeaponSelectWrap.id = "weapon-select-box";
    crelWeaponSelectWrap.innerHTML+= `
<div class="inventory-type-title">Weapons</div>
	`;
    let cellStartLeft=30;
    let cellStartTop=85;
    let cellNumber = 1;
    for(let i=0;i<currentRoom.hero.weaponsSet.length;i++){
      //ячейка weapon
      let crelWepSelItem = document.createElement('div');
      crelWepSelItem.className = 'weapon-select-cell';
      if(i==currentRoom.hero.activeInvIndex && currentRoom.hero.activeInvType == 'weapon'){
      crelWepSelItem.className += ' weapon-select-cell_active';
      }
      crelWepSelItem.style.left = cellStartLeft+'px';
      crelWepSelItem.style.top = cellStartTop+'px';
      crelWepSelItem.style.width = gameSettings.inventoryCellWidth+'px';
      crelWepSelItem.style.height = gameSettings.inventoryCellHeight+'px';
      crelWepSelItem.setAttribute('inv-index',i);
	crelWepSelItem.setAttribute('inv-type','weapon');
      crelWepSelItem.innerHTML+='<div class="inv-pic-wrapper">'+currentRoom.hero.weaponsSet[i].pic+'</div>';
      crelWepSelItem.innerHTML+='<div>'+currentRoom.hero.weaponsSet[i].name+'</div>';
      if(currentRoom.hero.weaponsSet[i].type=='ranged'){
        crelWepSelItem.innerHTML+='<div> Ammo: '+currentRoom.hero.weaponsSet[i].ammo+'</div>';
      } else if(currentRoom.hero.weaponsSet[i].type=='melee' && currentRoom.hero.weaponsSet[i].name!='hands'){
        crelWepSelItem.innerHTML+='<div> Durability: '+currentRoom.hero.weaponsSet[i].durability+'</div>';
      }
      crelWeaponSelectWrap.append(crelWepSelItem);
      cellStartLeft+=gameSettings.inventoryCellWidth+gameSettings.inventoryGap;
      if(cellNumber==gameSettings.inventoryCols){
        cellNumber=1;
        cellStartTop+=gameSettings.inventoryCellHeight+gameSettings.inventoryGap;
        cellStartLeft = 15;
      } else {
        cellNumber++;
      }
    }//конец ячейки weapon


		
	if(currentRoom.hero.consumables.length){
		//if consumables
 crelWeaponSelectWrap.innerHTML+= `
<div style="position:absolute;top:550px;" class="inventory-type-title">Consumables</div>
	`;
	consumCellStartLeft = 0;
	let crelConsumablesWrapper = document.createElement('div');
		crelConsumablesWrapper.id = 'consumables-wrapper';
		crelConsumablesWrapper.style="position:absolute;top:610px;";
    for(let i=0;i<currentRoom.hero.consumables.length;i++){
      //ячейка consumables
      let crelWepSelItem = document.createElement('div');
      crelWepSelItem.className = 'weapon-select-cell';
      if(i==currentRoom.hero.activeInvIndex && currentRoom.hero.activeInvType == 'consumable'){
      crelWepSelItem.className += ' weapon-select-cell_active';
      }
      crelWepSelItem.style.left = consumCellStartLeft+'px';
      crelWepSelItem.style.top = 0+'px';
      crelWepSelItem.style.width = gameSettings.inventoryCellWidth+'px';
      crelWepSelItem.style.height = gameSettings.inventoryCellHeight+'px';
      crelWepSelItem.setAttribute('inv-index',i);
	crelWepSelItem.setAttribute('inv-type','consumable');
      crelWepSelItem.innerHTML+='<div class="inv-pic-wrapper">'+currentRoom.hero.consumables[i].pic+'</div>';
      crelWepSelItem.innerHTML+='<div>'+currentRoom.hero.consumables[i].name+'</div>';
		crelWepSelItem.innerHTML+='<b>quant: '+currentRoom.hero.consumables[i].quantity+'</b>';
      crelConsumablesWrapper.append(crelWepSelItem);
      consumCellStartLeft+=gameSettings.inventoryCellWidth+gameSettings.inventoryGap;
    }//конец ячейки consumables

		crelWeaponSelectWrap.append(crelConsumablesWrapper);
	}//end if consumables
    domRoomWrapper.append(crelWeaponSelectWrap);

let domCells = document.getElementsByClassName('weapon-select-cell');
   for(let i=0;i<domCells.length;i++){
domCells[i].onclick = selectWeaponByClick;
   }
		
  }
  }

 function selectWeaponByClick(){
	let selectedType = this.getAttribute('inv-type');
	let selectedCell = this.getAttribute('inv-index');
	currentRoom.hero.activeInvIndex = selectedCell;
	currentRoom.hero.activeInvType = selectedType; 
   changeWeapon(currentRoom.hero.activeInvIndex);
   let domCells = document.getElementsByClassName('weapon-select-cell');
   for(let i=0;i<domCells.length;i++){
     let singleSelect = domCells[i];
     //console.log('singleSelect',singleSelect.classList);
     if(singleSelect.classList.contains('weapon-select-cell_active')){
       singleSelect.classList.remove('weapon-select-cell_active');
     }
     if(+singleSelect.getAttribute('inv-index')==currentRoom.hero.activeInvIndex && singleSelect.getAttribute('inv-type')==selectedType){
       singleSelect.classList.add('weapon-select-cell_active');
     }
   }
 }


  function pauseGame(){
	if(!gameState.gamePaused){
    //clearInterval(nIntervId);
	gameState.gamePaused = true;
	console.log('pause set');
	gameState.roomIsActive = false;
  } else {
    //clearInterval(nIntervId);
    //nIntervId = setInterval(frameBuilder,35/*16.7*/);
	gameState.gamePaused = false;
	console.log('run/unpause set');
	gameState.roomIsActive = true;
  }
  }

function renderGameFinishedScreen(){
	let selectedLevelId = +this.getAttribute('data-point-id');
	if(gameLevels[selectedLevelId].unlocked){
  if(document.getElementById('game-finished-screen')!=null){
    document.getElementById('game-finished-screen').remove();
  }
let crelGameFinishedScreen = document.createElement('div');
crelGameFinishedScreen.className = 'game-finished-screen';
crelGameFinishedScreen.id = 'game-finished-screen';
crelGameFinishedScreen.innerHTML = 
`<div class="game-finished-title">Game Finished Succesfull</div>
<div class="game-finished-stats">
	<div class="game-finished-stats__item">Total Points Earned: ${gameState.playerPoints}</div>
	<div class="game-finished-stats__item">Total Emenies Killed:  ${gameState.totalEnemsKilled}</div>
	<div class="game-finished-stats__item">Total attacks done: ${gameState.totalAttacksDone}   Total presigion; 0%</div>
	<div class="game-finished-stats__item">Total shots fired:   Shots presigion: 0%</div>
	<div class="game-finished-stats__item">Total hits done:  Hits presigion 0%</div>
	<div class="game-finished-stats__item">Total Room NoHarm Passed:</div>
</div>
`;
domScene.append(crelGameFinishedScreen);
	}
	changeActiveScreen('gameFinishedScreen');
}

function buildMapSections(){
gameState.mapPointSections=[];
  let iter = 'odd';
  let step = 1;
  let patternMatched = false;
  let sectionsCandidate = [];
  let colsQuant = 0;
  for(let i=0;1;i++){
    let singleStepObj = {};
    singleStepObj.step = step;
    if( iter == 'odd') {
    singleStepObj.rows = 1;
    singleStepObj.cols = 1;
    colsQuant++;
    } else if(iter == 'even') {
    singleStepObj.rows = getRandomIntInclusive(2,3);
    singleStepObj.cols = getRandomIntInclusive(1,3);
    colsQuant+=singleStepObj.cols;
    }
    //gameState.mapPointSections.push(singleStepObj);
    sectionsCandidate.push(singleStepObj);
    //console.log('варинат'+colsQuant);
     if(colsQuant==gameSettings.mapPointsMax && iter == 'even' || colsQuant>gameSettings.mapPointsMax){
colsQuant = 0;
       sectionsCandidate = [];
     }
      if(colsQuant==gameSettings.mapPointsMax && iter == 'odd'){
      patternMatched = true;
      break;
    }
  //смена четности
  if( iter == 'odd') {
     iter = 'even';
  } else {
     iter = 'odd';
  }
  step++;


  }//конец цикла
  if(patternMatched){
    gameState.mapPointSections=sectionsCandidate;
  }
  //console.log('gameState.mapPointSections',gameState.mapPointSections);
  buildMapPoints();
}

function buildMapPoints(){
gameState.mapPoints = [];
gameState.currentMapPointCol = 0;
gameState.currentMapPointRow = 0;
  let mapStep = 0;
   for(let a=0;a<gameState.mapPointSections.length;a++){
      //Одна секция
     let section = gameState.mapPointSections[a];
     //console.log('section.cols: '+section.cols);
     for(let b=0;b<section.cols;b++){
     //Одна колонка 
       let column = [];
        for(let c=0;c<section.rows;c++){
        //один поинт начало -----------------------------
let SinglePointObj = {
            step:mapStep,
          unlocked:false,
          currentRow:c,
};
  if(a==0 && c==0){
      //самая первая ячейка
     SinglePointObj.current = true;
    SinglePointObj.unlocked = true;
    SinglePointObj.startingPoint = true;
	console.log('Starting point----------------------------------------');
		console.log('Col: '+a+'Point: '+c);
    }
    if(a==1 && b==0){
      //вторая колонка
      SinglePointObj.unlocked = true;
    }
    if(a+1==gameState.mapPointSections.length && b==0){
      //самая последняя ячейка
      SinglePointObj.finishingPoint = true;
	console.log('Finishing point----------------------------------------');
		console.log('Col: '+a+'Point: '+c);
    }
		if(!SinglePointObj.startingPoint && !SinglePointObj.finishingPoint){
        let enemsCount = getRandomIntInclusive(gameSettings.roomEnMin,gameSettings.roomEnMax);
		let ensDivider = Math.floor(enemsCount/2);
        //define enems types set
		let ensRandCopyMass = gameLevels[gameState.currentLevel].enemsRandMass.slice();
		let maxTypes;
		if(enemsCount>ensRandCopyMass.length){
maxTypes = ensRandCopyMass.length;
		} else if(enemsCount<ensRandCopyMass.length) {
maxTypes = enemsCount;
		}
        let ensTypesCount = getRandomIntInclusive(1,maxTypes);
        let ensTypes = [];
        
        for(let i=0;i<ensTypesCount;i++){
        let oneEnemyTypeIndex = getRandomIntInclusive(0,ensRandCopyMass.length-1);
        let cuttedType = ensRandCopyMass[oneEnemyTypeIndex];
            ensTypes.push(cuttedType);
          ensRandCopyMass.splice(oneEnemyTypeIndex,1);
        }
        //console.log('ensTypes: ',ensTypes);
        //define weapons set
		let weaponContainsEnemGap = 4;
		let weaponTypeSpace =  Math.floor(ensDivider/weaponContainsEnemGap);
		let weaponTypeMax;
		let weaponsTypesCount;
		if(weaponTypeSpace<1){
weaponsTypesCount =1;
		}
		else if(weaponTypeSpace==1){
weaponsTypesCount = 1;
		} else if(weaponTypeSpace==2) {
weaponsTypesCount = 2;
		} else if (weaponTypeSpace>2) {
weaponsTypesCount = 3;
		}
let weaponsRandCopyMass = gameLevels[gameState.currentLevel].weaponsRandMass.slice();
			//если типов получается больше чем элементов в массиве этого региона
			if(weaponsTypesCount>weaponsRandCopyMass.length){
weaponsTypesCount=weaponsRandCopyMass.length;
			}
		console.log('single point starts----------------------------------------');
		console.log('Col: '+a+'Point: '+c);
		console.log('emenCount:'+enemsCount);
		console.log('ensDivider',ensDivider);
		console.log('weaponsTypesCount'+weaponsTypesCount);
        let weaponsTypes = [];
        
        for(let i=0;i<weaponsTypesCount;i++){
        let oneWeaponTypeIndex = getRandomIntInclusive(0,weaponsRandCopyMass.length-1);
        let cuttedType = weaponsRandCopyMass[oneWeaponTypeIndex];
            weaponsTypes.push(cuttedType);
          weaponsRandCopyMass.splice(oneWeaponTypeIndex,1);
        }
        console.log('weaponsTypes: ',weaponsTypes); 
          
        //create enems objects
		
		
        enemsObjects = [];
		let weaponGapCounter = 1;
		let wTypeOrderIndex = 0;
        for(let i=0;i<enemsCount;i++){
			//single enemy starts
          let enType;
          if(ensTypesCount==1){
            enType = ensTypes[0];
          } else {
             enType = ensTypes[getRandomIntInclusive(0,ensTypesCount-1)];
          }
          singleEnObj = Object.assign({}, enemsSource[enType]);
		if(i<ensDivider){
		if(weaponGapCounter==weaponContainsEnemGap && weaponTypeSpace==1 || weaponGapCounter==weaponContainsEnemGap && weaponTypeSpace>1){
		//weapon insert starts
weaponGapCounter = 0;
			if(weaponsTypes.length>1) {
			//если хотя бы два типа
			if(wTypeOrderIndex<weaponsTypes.length){
			singleEnObj.drop = Object.assign({},dropsSource[weaponsTypes[wTypeOrderIndex]]);
			wTypeOrderIndex++;
			} else {
				//если типы закончились теперь рандомный тип
				let randomTypeIndex = getRandomIntInclusive(0,weaponsTypes.length-1);
				let randomType = weaponsTypes[randomTypeIndex];
				singleEnObj.drop = Object.assign({},dropsSource[randomType]);
			}
		} else {
		//если всего один тип
singleEnObj.drop = Object.assign({},dropsSource[weaponsTypes[0]]);
		}
		//weapon insert ends
		} else {
		//insert drop 
          let randDropMassNumber = getRandomIntInclusive(0, gameLevels[gameState.currentLevel].dropsRandMass.length-1);
          let randDropName = gameLevels[gameState.currentLevel].dropsRandMass[randDropMassNumber];
          singleEnObj.drop = Object.assign({}, dropsSource[randDropName]);
		}
		}
          enemsObjects.push(singleEnObj);
		weaponGapCounter++;
		//single enemy ends
        }
		//Если enems меньше чем weapon gap просто инсерт 1 раз в рандомного enemy
		if(weaponTypeSpace<1){
			let randEnIndex = getRandomIntInclusive(0, enemsObjects.length-1);
			enemsObjects[randEnIndex].drop = Object.assign({},dropsSource[weaponsTypes[0]]);
		}
          console.log('enemsObjects: ',enemsObjects);
          console.log('------------------------------single point ends');
		
        
        //build point 
          SinglePointObj.rules={
            enemsCount:enemsCount,
           enemsTypes:ensTypes,
          weaponsTypes:weaponsTypes,
          enemsObjects:enemsObjects,
          };
        }

          column.push(SinglePointObj);
        //console.log('column: ',column);
          //один поинт конец ---------------------------------
        }

       
       gameState.mapPoints.push(column);
      mapStep++;
     }//конец колонки

   }//конец секции
  console.log('gameState.mapPoints: ',gameState.mapPoints);
}

function renderMap(){
  if(document.getElementById('map')!=null){
    document.getElementById('map').remove();
  }
  let crelMap = document.createElement('div');
  let crelStepsWrapper = document.createElement('div');
  crelStepsWrapper.className = 'steps-wrapper';
  for(let i=0;i<gameState.mapPoints.length;i++){
    //Отдельная колонка
    let singleCol = gameState.mapPoints[i];
     let crelCol = document.createElement('div');
    crelCol.className = 'map-col'; 
  for(let r=0;r<singleCol.length;r++){
    //Отдельный поинт
     let crelRow = document.createElement('div');
    crelRow.className = 'map-row';
	  let crelPointStateBox = document.createElement('div');
	  crelPointStateBox.className = 'point-state-box';
    if(!singleCol[r].unlocked && !singleCol[r].finishingPoint){
    crelPointStateBox.innerHTML='<div class="locked-point-title">Locked point</div>';
    }
    crelRow.setAttribute('data-col',i);
    crelRow.setAttribute('data-row',r);
    if(singleCol[r].startingPoint){
      crelRow.innerHTML='<div class="start-and-finish-title">Level Start</div>';
    }
    if(singleCol[r].finishingPoint){
      crelRow.innerHTML='<div class="start-and-finish-title">Level Finish</div>';
    }
  if(singleCol[r].unlocked && !singleCol[r].startingPoint){
      crelRow.classList.add('unlocked');
    crelPointStateBox.innerHTML='<div class="unlocked-point-title">Unlocked point</div>';
    }
    if(singleCol[r].current){
      crelPointStateBox.innerHTML='<div class="current-point-title">Current point</div>';
      crelRow.classList.remove('unlocked');
      crelRow.classList.add('current'); 
    }
    if(singleCol[r].finished){
      crelRow.classList.remove('unlocked');
      crelRow.classList.add('finished');
	crelPointStateBox.innerHTML='<div class="finished-point-title">Finished point</div>';
    }
	crelRow.append(crelPointStateBox);
    if(!singleCol[r].startingPoint && !singleCol[r].finishingPoint){
    let pointEnemsTypes = '';
    for(let e=0;e<singleCol[r].rules.enemsTypes.length;e++){
      pointEnemsTypes+='<div>'+singleCol[r].rules.enemsTypes[e]+'</div>';
    }
    let pointWeaponsTypes = '';
    for(let e=0;e<singleCol[r].rules.weaponsTypes.length;e++){
      pointWeaponsTypes+='<div>'+singleCol[r].rules.weaponsTypes[e]+'</div>';
    }
    crelRow.innerHTML+=`
    <div>Col: `+i+` Point: `+r+`</div>
    <div>enemsCount: (`+singleCol[r].rules.enemsCount+`)</div>
    <div>* Enems *</div>
    <div class="point-enems-types">`+pointEnemsTypes+`</div>
    <div>* Weapons *</div>
    <div class="point-weapons-types">`+pointWeaponsTypes+`</div>
    `;
    }
    if(!singleCol[r].current && !singleCol[r].finished && singleCol[r].unlocked){
    let crelStartBtn = document.createElement('button');
    crelStartBtn.append('select');
    crelStartBtn.className='point-select-btn';
	if(singleCol[r].finishingPoint){
crelStartBtn.id='finish-level-btn';
	}
    crelRow.append(crelStartBtn);
    }
    crelCol.append(crelRow);
    }//конец рядов
      crelStepsWrapper.append(crelCol);
  }//конец колонки

    crelMap.append(crelStepsWrapper);
  crelMap.id="map";
crelMap.className="map-hidden";
  domScene.append(crelMap);
  addEventsOnMap();
}

function toggleMap(){
	let rendMap = document.getElementById('map');
	if(rendMap.classList.contains('map-visible')){
		rendMap.classList.remove('map-visible');
		rendMap.classList.add('map-hidden');
		
	} else if (rendMap.classList.contains('map-hidden')) {
		rendMap.classList.remove('map-hidden');
		rendMap.classList.add('map-visible');
		changeActiveScreen('mapScreen');
	}
	pauseGame();
}

function toggleRegionMap(doPause=false){
	if(doPause){
		pauseGame();
	}
	//console.log('toggleRegionMap executed');
	let rendMap = document.getElementById('region-map');
	if(rendMap!=null && rendMap.classList.contains('map-visible')){
		rendMap.classList.remove('map-visible');
		rendMap.classList.add('map-hidden');
	} else if (rendMap!=null && rendMap.classList.contains('map-hidden') || document.getElementById('region-map')==null) {
		renderRegionMap();
		changeActiveScreen('regionMapScreen');
	}
}

function addEventsOnMap(){
  let pointSelectsCollection = document.getElementsByClassName('point-select-btn');
  for(let i=0;i<pointSelectsCollection.length;i++){
	if(pointSelectsCollection[i].id=='finish-level-btn') {
pointSelectsCollection[i].onclick=unlockNextRegion;
	} else {
    pointSelectsCollection[i].onclick=mapPointSelect;
	}
  }
}

  function mapPointSelect(){
    let selectedCol = +this.closest('.map-row').getAttribute('data-col');
    let selectedRow = +this.closest('.map-row').getAttribute('data-row');
//Переписывание свойств текущей и выбранной точек
      delete gameState.mapPoints[gameState.currentMapPointCol][gameState.currentMapPointRow].current;
      gameState.mapPoints[gameState.currentMapPointCol][gameState.currentMapPointRow].finished = true;
      gameState.mapPoints[selectedCol][selectedRow].current=true;
      if(gameState.mapPoints[selectedCol].length>1){
        for(let i=0;i<gameState.mapPoints[selectedCol].length;i++){
          if(!gameState.mapPoints[selectedCol][i].current){
          gameState.mapPoints[selectedCol][i].unlocked = false;
          }
        }
      }
	//Переназначение текущей точки в gameState
      gameState.currentMapPointCol = selectedCol;
      gameState.currentMapPointRow = selectedRow;
	  //запуск room скрытие и перерендер map
		createAndRenderRoom();
		toggleMap();
		renderMap();
	  console.log('map-points-selected',gameState.mapPoints);
  }
function checkAndUnlockPoints(){
			//Определение текущей и следующей колонки
		let currentCol = gameState.currentMapPointCol;
		let currentRow = gameState.currentMapPointRow;
	    let currentColNext = +currentCol+1;
	  let currentPoint = gameState.mapPoints[currentCol][currentRow];
  let pointEnemsSet = currentPoint.rules.enemsObjects;
	let allWaveDead = true;
	for(let b=0;b<currentRoom.enems.length;b++){
		if(!currentRoom.enems[b].dead){
			allWaveDead = false;
		}
	}
	if(!pointEnemsSet.length && allWaveDead){
		//unlocking starts
	      if(currentCol+1<gameState.mapPoints.length){
	      if(gameState.mapPoints[currentCol].length==1) {
	        for(let i=0;i<gameState.mapPoints[currentColNext].length;i++){
	          gameState.mapPoints[currentColNext][i].unlocked = true;
	        }
	      } else if(gameState.mapPoints[currentColNext].length==1) {
	        gameState.mapPoints[currentColNext][0].unlocked = true;
	      } else if(gameState.mapPoints[currentColNext].length>1) {
	        gameState.mapPoints[currentColNext][currentRow].unlocked = true;
	      }
	    }
		checkIfStageCleared();
		renderMap();
		//unlocking ends
	}//if empty ends
}

function checkIfStageCleared(){
	let dropsOnFloor = document.getElementsByClassName('drop-item');
	let waveRendered = document.getElementsByClassName('enemy');
	let currentCol = gameState.currentMapPointCol;
		let currentRow = gameState.currentMapPointRow;
	let currentPoint = gameState.mapPoints[currentCol][currentRow];
  let pointEnemsSet = currentPoint.rules.enemsObjects;
	if(!dropsOnFloor.length && !pointEnemsSet.length && !waveRendered.length){
		roomFinished();
	}
}


function renderRegionMap(){
	//console.log('regions',gameLevels);
  if(document.getElementById('region-map')!=null){
    document.getElementById('region-map').remove();
  }
  let crelRegMap = document.createElement('div');
	crelRegMap.id = 'region-map';
	crelRegMap.className = 'region-map map-visible';
	for(let i=0;i<gameLevels.length;i++){
		let crelRegMapPoint = document.createElement('div');
		crelRegMapPoint.setAttribute('data-point-id',i);
		crelRegMapPoint.style.top = gameLevels[i].top+'px';
		crelRegMapPoint.style.left = gameLevels[i].left+'px';
		crelRegMapPoint.className = 'region-map-point';
		crelRegMapPoint.innerHTML='<div style="font-weight:700">'+i+'</div>';
		crelRegMapPoint.append(gameLevels[i].name);
		
		/*if(gameLevels[i].gameStartingPoint){
crelRegMapPoint.style.border = '1px solid yellow';
		}
		if(gameLevels[i].gameFinishingPoint){
crelRegMapPoint.style.border = '1px solid violet';
		}*/
				if(gameLevels[i].currentPoint){
crelRegMapPoint.innerHTML+='<div style="color:yellow;">Current Point</div>';
crelRegMapPoint.classList.add('region-point-current');
		}  
		if(gameLevels[i].passed){
crelRegMapPoint.classList.add('region-point-passed');
crelRegMapPoint.innerHTML+='<div style="color:gray;">Passed</div>';
		}
		


		if(gameLevels[i].unlocked){
			crelRegMapPoint.classList.add('region-point-unlocked');
			crelRegMapPoint.innerHTML+='<div style="color:#3077ff;">Unlocked</div>';
		} else if(!gameLevels[i].gameStartingPoint && !gameLevels[i].unlocked && !gameLevels[i].passed && !gameLevels[i].currentPoint){
			crelRegMapPoint.innerHTML+='<div style="color:gray;">Locked</div>';
		}
		crelRegMap.append(crelRegMapPoint);
	}
	let crelRegionHeroMarker = document.createElement('div');
	crelRegionHeroMarker.id = 'region-hero-marker';
	crelRegionHeroMarker.className = 'region-hero-marker';
	crelRegionHeroMarker.style.top = gameLevels[gameState.currentLevel].top+'px';
	crelRegionHeroMarker.style.left = gameLevels[gameState.currentLevel].left+'px';
	crelRegionHeroMarker.style.opacity = 1;
	crelRegionHeroMarker.setAttribute('blinking','');
	crelRegionHeroMarker.setAttribute('blink-dir','toHide');
	crelRegMap.append(crelRegionHeroMarker);
	domScene.append(crelRegMap);
	let pointsCollection = document.getElementsByClassName('region-map-point');
	for(let i=0;i<pointsCollection.length;i++){
	if(!gameLevels[i].gameStartingPoint && !gameLevels[i].gameFinishingPoint) {
	pointsCollection[i].onclick = selectRegionPoint;
	}
	if(gameLevels[i].gameFinishingPoint) {
	pointsCollection[i].onclick = renderGameFinishedScreen;
	}		
	}
}

function selectRegionPoint(){
	let selectedLevelId = +this.getAttribute('data-point-id');
	if(gameLevels[selectedLevelId].unlocked && !gameLevels[selectedLevelId].currentPoint && !gameLevels[selectedLevelId].passed){
	//console.log('Выбранный уровень', gameLevels[selectedLevelId]);
	delete gameLevels[gameState.currentLevel].currentPoint;
	gameLevels[gameState.currentLevel].passed=true;
	gameLevels[gameState.currentLevel+1].currentPoint = true;
	delete gameLevels[gameState.currentLevel+1].unlocked;
	gameState.currentLevel = gameState.currentLevel+1;
	buildMapSections();
	toggleRegionMap();
	renderMap();
	toggleMap();
	}
}

function blinking(){
let blinkingCollection = document.querySelectorAll('[blinking]');


for(let i=0;i<blinkingCollection.length;i++){
	let singleBlinks = blinkingCollection[i];
	//single elment starts
	let isInRoom = Boolean(singleBlinks.closest('#room-wrapper'));
	if(isInRoom && !gameState.gamePaused || !isInRoom){
	//define speed
	let blinkSpeed;
	if(singleBlinks.getAttribute('blinking')){
blinkSpeed = +singleBlinks.getAttribute('blinking');
	} else {
blinkSpeed = 0.1;
	}
	//change directions
	if(+singleBlinks.style.opacity>1){
		singleBlinks.removeAttribute('blink-dir');
		singleBlinks.setAttribute('blink-dir','toHide');
	} else if(+singleBlinks.style.opacity<0){
		singleBlinks.removeAttribute('blink-dir');
		singleBlinks.setAttribute('blink-dir','toShow');
	}
	//change opacity
	if(singleBlinks.getAttribute('blink-dir')=='toHide'){
		singleBlinks.style.opacity = +singleBlinks.style.opacity-blinkSpeed;
	} else if(singleBlinks.getAttribute('blink-dir')=='toShow'){
		singleBlinks.style.opacity = +singleBlinks.style.opacity+blinkSpeed;
	}
}
	//single element ends
}
	
}

function unlockNextRegion() {
	gameLevels[gameState.currentLevel+1].unlocked = true;
	delete gameLevels[gameState.currentLevel].unlocked;
	toggleMap();
	
	toggleRegionMap();
}

//functions starting with init	
sceneRender();
renderTotalPoints();
toggleRegionMap();
function frameBuilder() {
inRoomTimers();
globalTimers();
}

//renderMap();
//toggleRegionMap();
document.addEventListener('keydown',keydown);
document.addEventListener('keyup',keyup);
//attack on mouse click anywhere
document.addEventListener('mousedown',function(){
	if(gameState.activeScreen == 'roomScreen'){
	currentRoom.hero.attackDowned = true;
	}
});
document.addEventListener('mouseup',function(){
	if(currentRoom.hero.attackDowned){
	currentRoom.hero.attackDowned = false;
	}
});

//DevTools starts
function devToolsRender(){
  if(document.getElementById('devTools')){
    document.getElementById('devTools').remove();
  }
  let crelDevTools = document.createElement('div');
  crelDevTools.id = 'devTools';
crelDevTools.innerHTML =`
<button id="setRoom">Start Test Room</button>
<button id="setMenu">Start Menu</button>
<button id="setHands">Hands</button>
<button id="setGun">Gun</button>
<button id="setMachineGun">MachineGun</button>
<button id="setRifle">Rifle</button>
<button id="setKnife">knife</button>
<button id="setAxe">axe</button>
<button id="setMachete">machete</button>
<button id="setPause">Pause</button>
<button id="setFrame">NextFrame</button>
<button id="setWave">MakeWave</button>
<button id="toggleMap">toggleMap</button>
`;
document.getElementsByTagName('body')[0].append(crelDevTools);
document.getElementById('setRoom').onclick = function(){
  createAndRenderRoom();
  console.log('start Test Room');
};
document.getElementById('setHands').onclick = function(){
  changeWeapon('hands');
  console.log('setHands');
};
document.getElementById('setGun').onclick = function(){
  changeWeapon('gun');
  console.log('setGun');
};
document.getElementById('setMachineGun').onclick = function(){
  changeWeapon('machineGun');
  console.log('setMachineGun');
};
document.getElementById('setRifle').addEventListener('click', function(){
  changeWeapon('rifle');
  console.log('set Rifle');
});
document.getElementById('setKnife').onclick = function(){
  changeWeapon('knife');
  console.log('setKnife');
};
document.getElementById('setAxe').onclick = function(){
  changeWeapon('axe');
  console.log('setAxe');
};
document.getElementById('setMachete').onclick = function(){
  changeWeapon('machete');
  console.log('setMachete');
};
document.getElementById('setPause').onclick = function(){
  pauseGame();
};
document.getElementById('setFrame').onclick = function(){
  frameBuilder();
  console.log('setNextFrame');
};
document.getElementById('setWave').onclick = function(){
  createAndRenderEnems();
  console.log('setWave');
};
document.getElementById('toggleMap').onclick = function(){
  toggleMap();
  console.log('toggleMap');
};
};
devToolsRender();
//DevTools ends

//frame animation start
clearInterval(nIntervId);
nIntervId = setInterval(frameBuilder,35/*16.7*/);

	
}//gameInit end
let nIntervId;


let crelInitBtn = document.createElement('button');
crelInitBtn.id = 'init';
crelInitBtn.style='position:absolute;z-index:10;';  
crelInitBtn.append('init');
document.getElementsByTagName('body')[0].append(crelInitBtn);
document.getElementById('init').onclick = gameInit;
});
