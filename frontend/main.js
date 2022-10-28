var GLOBAL_TVL		=	0;
var GLOBAL_VOL		=	0;
var GLOBAL_TX		=	0;
var STG_PRICE		=	0;
var ETH_PRICE		=	0;
var TOTAL_VOLUME	=	0;
var TOTAL_TXNS		=	0;
GLOBAL_TOTAL_AVG	=	0;

var API_URL			=	"https://krtarub6bgorw73mx7daadxgcu0vugit.lambda-url.us-east-1.on.aws/stargateAPI?";
var chainsList		=	['ethereum', 'binance', 'avalanche', 'polygon', 'arbitrum', 'optimism', 'fantom'];
var chainsIDList	=	[1,2,6,9,10,11,12];
var chart_option	=	{ elements: { point: { radius: 0 } }, plugins: { legend: { display: false,  } }, scales: { y: { grid: { borderColor: '#ffffff30' , tickColor: '#ffffff30', color: '#ffffff10'} ,ticks: { color: '#ffffff80', font:'Open Sans'  } }, x: { grid: { borderColor: '#ffffff30' , tickColor: '#ffffff30', color: '#ffffff10' } ,ticks: { color: '#ffffff80', font:'Open Sans' } } } };

// show left bar
$('#contentLeftBar').fadeIn();
 
    
    

function backToHome(page) {
    	if(page == 1) {
    		$('#userLeftBar').hide('slide');
    		$('#transfersLeftBar').hide('slide');
    		$('#leftHide').css('opacity', '1');

    		$('#contentUserProfil').hide('slide',{direction: "up" });
    		$('#contentTransfers').hide('slide', {direction: "up" });
    		
    		$('#contentHome').show('slide');
    		
    		$('.trTransfers').remove();
    		$('#transfersResultTxs').append('<tr class="trTransfers"><td colspan=11"><br/><br/><br/><br/><center><i class="fa-thin fa-spinner-third fa-spin" style="font-size:83px;"></i><div style="margin-top:10px;">loading...</div></center></td></tr>');
    	}
    }

function showHomeSupply(chainName) {
	$('.homeTabSup').hide();
	$('.logoHomeSupply').css('opacity', '0.3');
	$('#homeTableSupply_'+chainName).show();
}


function initHomePage() {

 	// add supply table
	chainsList.forEach(function (chainName) {
    	if(chainName == "ethereum") { var display = ""; } else { var display = "display: none;" }
    	$('#divHomeTableSupply').append('<table id="homeTableSupply_'+chainName+'" class="homeTabSup" border="0" style="'+display+';font-family:\'Open Sans\';margin-left:1%;margin-top:0px;width:98%;font-size:14px;"> <tr style="color:white;font-size:13px;padding:10px;"> <td class="trHomeTablePool" style="border-top-left-radius:5px;">Blockchain</td> <td class="trHomeTablePool">Description</td> <td class="trHomeTablePool"><center>Contract address</center></td> <td class="trHomeTablePool" style="border-top-right-radius:5px;">STG available / locked</td> </tr> </table>');
	});

	$.get("https://www.binance.com/api/v3/avgPrice?symbol=ETHUSDT", function (binance) {
	var ETH_PRICE	=	binance['price'];
	$.get(API_URL+"action=getContracts", function(data) {
			data[1].forEach( async function(apiData) {
				
				if(apiData["type"] == "pool") {
					
					var chainID		=	apiData['chainID'];
					var poolID		=	apiData['poolID'];
					var blockchain	=	apiData['chainName'];
					var token		=	apiData['tokenName'];
					
					await $.get(API_URL+"action=getLast24hPoolData&chainID="+chainID+"&poolID="+poolID+"", async function(poolData) {
						
						await $.get(API_URL+"action=getPoolTVL&chainID="+chainID+"&poolID="+poolID+"", async function(tvlData) {
						
							if(apiData['poolID'] == 13) { decimals 	= 1e18; mul	=	ETH_PRICE;pref = "Ξ"; decimalss = 1e18; } 
							else if(apiData['chainID'] == 2) { decimals = 1e18; mul = 1; decimalss = 1e6; pref = "$"; }
							else { decimals = 1e6; mul = 1; decimalss = 1e6; pref = "$"; }
							
							var usd_volume		=	poolData[1][0]['volume'];
							var txns_count		=	poolData[1][0]['txs'];
							var total_token		=	tvlData[1][0]['total_tokens_available'];
							var fee_protocol	=	tvlData[1][0]['protocolFeeBalance'];
							var fee_equilib		=	tvlData[1][0]['eqFeePool'];
							
							var td_vol			=	Intl.NumberFormat('en-US', {}).format(usd_volume);
							var td_tvl			=	Intl.NumberFormat('en-US', {}).format((total_token/decimals)*mul);
							var td_fee_prot		=	'<span class="blue">'+pref+'</span>'+Intl.NumberFormat('en-US', {}).format((fee_protocol/decimalss));
							var td_fee_equilib	=	'<span class="blue">'+pref+'</span>'+Intl.NumberFormat('en-US', {}).format((fee_equilib/decimalss));
							
							var td				=	'<td class="tdHome"><img src="./img/'+chainID+'.svg" class="imgLogo" /> &nbsp;'+blockchain+'</td><td class="tdHome" style="opacity:0.7;">'+chainID+'</td><td class="tdHome" style="opacity:0.7;">'+poolID+'</td><td class="tdHome"><img src="./img/'+token+'.png" class="imgLogo">&nbsp;'+token+'</td><td class="tdHome"><span class="blue">$</span>'+td_vol+'</td><td class="tdHome" style="opacity:0.7;">'+txns_count+'</td><td class="tdHome"><span class="blue">$</span>'+td_tvl+'</td><td class="tdHome" style="opacity:0.7;">'+td_fee_prot+'</td><td class="tdHome" style="opacity:0.7;">'+td_fee_equilib+'</td>';
							
							GLOBAL_VOL			=	GLOBAL_VOL+poolData[1][0]['volume'];
							GLOBAL_TVL 			=	GLOBAL_TVL+(tvlData[1][0]['total_tokens_available']/decimals)*mul;
							GLOBAL_TX			=	GLOBAL_TX+poolData[1][0]['txs'];
							
							$('#home_pool_'+chainID+'_'+poolID).append(td);
							$('#GLOBAL_TVL').html('$'+Intl.NumberFormat('en-US', {}).format(GLOBAL_TVL));
							$('#GLOBAL_24H_VOL').html('$'+Intl.NumberFormat('en-US', {}).format(GLOBAL_VOL));
							$('#GLOBAL_TXNS_COUNT').html(GLOBAL_TX);
						});
						
					});
				
				} else { }
		});
		
	});		
	});


	
	$.get("https://www.binance.com/api/v3/avgPrice?symbol=STGUSDT", function (binance) {
	
	var STG_PRICE	=	binance['price'];
	var SUPPLY_ARR	=	[];
	
	$('#HOME_STG_PRICE').html('<span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(STG_PRICE));
	
	$.get(API_URL+"action=getCirculatingSupply", function(data) {
		data[1].forEach( async function(apiData) {
			
			// Total Circulating Supply
			if(apiData["chainName"] == "all") {
				CIRC_SUPPLY	=	apiData["amount"];
				MARKET_CAP	=	'<span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(CIRC_SUPPLY*STG_PRICE);
				
				$('#HOME_MARKETCAP').html(MARKET_CAP);
				$('#HOME_CIRCSUPPLY').html(Intl.NumberFormat('en-US', {}).format(CIRC_SUPPLY));
			} else {
				
				var current_name	=	apiData["chainName"].toLowerCase()+"_"+apiData["description"].toLowerCase().split(' ').join('_')+"_"+apiData["contract"];
				
				
				
				if(!SUPPLY_ARR.includes(current_name)) {
				
					SUPPLY_ARR.push(current_name);
					if(apiData["amount"] > 0) { color = "tdGreen"; } else { color = "tdRed"; }
					if(apiData["amount"] != 0) {
					$('#homeTableSupply_'+apiData["chainName"].toLowerCase()).append('<tr><td class="tdHome">'+apiData["chainName"]+'</td><td class="tdHome">'+apiData["description"]+'</td><td class="tdHome" style="opacity:0.7;font-size:13px;cursor:pointer;">'+apiData["contract"]+'</td><td class="tdHome '+color+' ">'+Intl.NumberFormat('en-US', {}).format(apiData["amount"])+'</td></tr>');
					} else { }
				
				} else { }
				
			}
			
			
		});
	});
	});


	$.get(API_URL+"action=getDailyTVL", function(data) {
		var tvl_date	=	[];
		var tvl_value	=	[]
		var tvlChart 	= document.getElementById('homeTVLChart');
		
		
		data[1].forEach( async function(apiData) {
			tvl_date.push(apiData['date'].substr(0,10));
			tvl_value.push(apiData['usd_tvl']);
			});
		
		
		
		var viewTvlChart	= new Chart(tvlChart, {
			type: 'line',
    		data: {
       	 	labels: tvl_date,
        	datasets: [{
            data:tvl_value,
            borderColor: '#5ab1e6',
            		backgroundColor: '#ffffff',
            		tension: 0.5,
            		fill: { target: 'origin', above: 'rgb(90, 177, 230, 0.13)' }
        		}]
   			 },
    		defaults: { color : '#ffffff50' },
    		options: chart_option
		});
	});



	$.get(API_URL+"action=getDailyVolume", function(data) {
		var vol_date	=	[];
		var vol_value	=	[];
		var volChart 	=	document.getElementById('homeTVLVolume');
		
		var txns_value	=	[];
		var txnsChart	=	document.getElementById('homeTXNsChart');
		
		data[1].forEach( async function(apiData) {
			if(apiData['date'] != "2022-05-12T00:00:00.000Z") {
				vol_date.push(apiData['date'].substr(0,10));
				vol_value.push(apiData['volume']);
				txns_value.push(apiData['txns']);
			}
			
			TOTAL_VOLUME		=	TOTAL_VOLUME+apiData['volume'];
			TOTAL_TXNS			=	TOTAL_TXNS+apiData['txns'];
			GLOBAL_TOTAL_AVG	=	TOTAL_VOLUME/TOTAL_TXNS;
			
			$('#GLOBAL_TOTAL_VOL').html('$'+Intl.NumberFormat('en-US', {}).format(TOTAL_VOLUME));
			$('#GLOBAL_TOTAL_TX').html(TOTAL_TXNS);
			$('#GLOBAL_TOTAL_AVG').html('$'+Intl.NumberFormat('en-US', {}).format(GLOBAL_TOTAL_AVG));
			
		});
		
		
		
		var viewTvlChart	= new Chart(volChart, {
			type: 'line',
    		data: {
        		labels: vol_date,
        		datasets: [{
            		data:vol_value,
            		borderColor: '#5ab1e6',
            		backgroundColor: '#ffffff',
            		tension: 0.5,
            		fill: { target: 'origin', above: 'rgb(90, 177, 230, 0.13)' }
        		}]
   			 },
    		defaults: { color : '#ffffff50' },
    		options: chart_option
		});
		
		
		var viewTxnsChart	= new Chart(txnsChart, {
			type: 'line',
    		data: {
        		labels: vol_date,
        		datasets: [{
            		data:txns_value,
            		borderColor: '#5ab1e6',
            		backgroundColor: '#ffffff',
            		tension: 0.5,
            		fill: { target: 'origin', above: 'rgb(90, 177, 230, 0.13)' }
        		}]
   			 },
    		defaults: { color : '#ffffff50' },
    		options: chart_option
		});
	});

}
