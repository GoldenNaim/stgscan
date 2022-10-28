// Search function
function search() {
		var input	=	$('#inputSearch').val();
		
		
    		
		if(!checkAddress(input) && !checkTxHash(input)) {
			
			showPopup(1);
			clearInterval(loadSearchInterval);
			
		} else {
			
			showPopup(2);
			
			if(checkAddress(input)) { var API_CALL	=	"user"; } else { var API_CALL	=	"txhash"; }
			
			$.get(API_URL+"action=getTransfers&"+API_CALL+"="+input+"", async function(data) {
				
				var result_number	=	data[0]['number_of_results'];
				
				clearInterval(loadSearchInterval);
				
				// No results for this address / txHash
				if(result_number == 0) {
					
					showPopup(3);

				} 
				
				else {
					
					
					
					$('#contentHome').hide();
					$('#userLeftBar').show('slide');
    				$('#leftHide').css('opacity', '0.3');
    				$('#inputSearch').val('');
    				
    				$('#contentTransfers').hide();
    				$('#contentUserProfil').fadeIn();
    				
    				$('#transfersLeftBar').hide('slide');
    				
    				// remove Popup
    				hidePopup();
    				
    				// reset 
    				var txi		=	0;
    				$('#userFullViewTxns').css('height', '300px');
    				$('#userViewMoreTx').show();
    				$('#leftLastTransactions').html('');
    				$('#contentTopUserAddress').html('');
    				$('#userViewLastTxns').html('<tr style="color:white;font-size:13px;padding:10px;"> <td class=""></td> <td class="trHomeTablePool" style="border-top-left-radius:5px;">Date</td> <td class="trHomeTablePool">Token</td> <td class="trHomeTablePool">Transaction hash</td> <td class="trHomeTablePool">LPs Fee </td> <td class="trHomeTablePool">EQ Rewards</td> <td class="trHomeTablePool">EQ Fee</td> <td class="trHomeTablePool">Protocol Fee </td> <td class="trHomeTablePool" style="border-top-right-radius:5px;">USD Value</td> </tr>');
    				
    				var user	=	data[1][0]['txFrom'];
    				
    				$('#current_user').val(user);
    				
    				$('#menuUserAddress').html(user.substr(0,7)+'.....'+user.substr(37,5));
    				
    				$('#contentTopUserAddress').append(user);
    				
    				// volume + txns
    				$.get(API_URL+"action=getUserVolume&user="+user+"", function(volData) {
    					
    					$('#USER_TOP_VOLUME').html('$'+Intl.NumberFormat('en-US', {}).format(volData[1][0]['volume']));
    					$('#USER_TOP_TXNS_COUNT').html(Intl.NumberFormat('en-US', {}).format(volData[1][0]['txns']));
    				});
    				
					
					
						
					// If initial call was for TX
					if(API_CALL == "txhash") {
					
						showTransactionReport(input, data[1][0]["usd_value"], data[1][0]["timestamp"], data[1][0]["txFrom"], data[1][0]["srcChainID"], data[1][0]["dstChainID"]);
						
						await $.get(API_URL+"action=getTransfers&user="+user+"", function(newData) {
							data = newData;
						});
					
					} else { }
					
					
					
					// Show load more tx btn 
					if(data[0]['number_of_results'] >= 6) {
							$('#userViewMoreTx').show();
						} else {
							$('#userViewMoreTx').hide();
					}
					
					// View transactions table
					data[1].forEach( async function(apiData) {
						
						var txTimestamp	=	apiData['timestamp']*1000;
						var txDate 		= 	new Date(txTimestamp);
						var showDate	= 	txDate.getFullYear()+"/"+(txDate.getMonth()+1)+"/"+txDate.getDate()+" "+txDate.getHours()+":"+txDate.getMinutes();
							
							
						if(txi <= 6) {
							$('#leftLastTransactions').append('<div onClick="showTransactionReport(\''+apiData["txHash"]+'\', \''+apiData["usd_value"]+'\', \''+apiData["timestamp"]+'\', \''+apiData["txFrom"]+'\', \''+apiData["srcChainID"]+'\', \''+apiData["dstChainID"]+'\');"   class="leftListInactive menuUserTx" style="padding-left:5px;font-family:\'Roboto\';font-size:13px;"> <div style="margin-top:5px;width:99%;"> <table border="0" style="width:99%;"> <tr> <td style="width:200px;"> <span style="opacity:0.7;font-size:13px;">'+showDate+'</span> <br/><span style="font-size:20px;"> <span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(apiData['usd_value'])+' </span> </td> <td style="opacity:0.5;"> <img src="./img/'+apiData['srcChainID']+'.svg" style="height:20px;" /> </td> <td style="opacity:0.5;"> <i class="fa fa-chevron-right" /> </td> <td style="opacity:0.5;padding-left:3px;"> <img src="./img/'+apiData['dstChainID']+'.svg" style="height:20px;" /> </td> </tr> </table> </div> </div>');
							txi++;
						} else { }
						
						
						
						
						if(apiData['srcPoolID'] == 13) { decimals 	= 1e18; mul	=	ETH_PRICE;pref = "Ξ"; decimalss = 1e18; } 
						else if(apiData['srcChainID'] == 2) { decimals = 1e18; mul = 1; decimalss = 1e6; pref = "$"; }
						else { decimals = 1e6; mul = 1; decimalss = 1e6; pref = "$"; }
							
						$('#userViewLastTxns').append('<tr  onClick="showTransactionReport(\''+apiData["txHash"]+'\', \''+apiData["usd_value"]+'\', \''+apiData["timestamp"]+'\', \''+apiData["txFrom"]+'\', \''+apiData["srcChainID"]+'\', \''+apiData["dstChainID"]+'\');" class="trUserTx" style="cursor:pointer,color:white;font-size:13px;padding:10px;"> <td class="tdHome" style="text-align:center;"><table><tr><td><img src="./img/'+apiData['srcChainID']+'.svg" style="height:20px;" /></td><td><i class="fa fa-chevron-right"></i></td><td><img src="./img/'+apiData['dstChainID']+'.svg" style="height:20px;" /></tr></table></td><td class="tdHome">'+showDate+'</td>  <td class="tdHome"><img src="./img/tokens/'+apiData['srcChainID']+'_'+apiData['srcPoolID']+'.png" style="width:20px;"></td> <td class="tdHome"><i class="fa-duotone fa-clone" onClick="navigator.clipboard.writeText(\''+apiData['txHash']+'\'); " style="opacity:0.7;cursor:pointer;"></i> &nbsp; '+apiData['txHash'].substr(0,7)+'...'+apiData['txHash'].substr(-7,7)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['lpFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue"  style="opacity:0.5;" >'+pref+'</span>'+(apiData['eqReward']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['eqFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue" >'+pref+'</span>'+(apiData['protocolFee']/decimalss).toFixed(4)+'</td> <td class="tdHome"><span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(apiData['usd_value'])+' </span></td> </tr>');
				
					});
					
					
					// Load Volume + Txns Charts
					loadUserViewChart(user);
				}
			});
		}
		
}

// Load charts 
function loadUserViewChart(address) {
		// Reset Canvas
		$('#userDailyTxns').html('');
		$('#userDailyVol').html('');
		$('#userDailyTxns').remove();
		$('#userDailyVol').remove();
		
		$('#userDivDailyTxns').html('<canvas id="userDailyTxns" height="200vw"></canvas>');
		$('#userDivDailyVol').html('<canvas id="userDailyVol" height="200vw"></canvas>');
		
		// Load from API
		$.get(API_URL+"action=getUserDailyVolume&user="+address+"", function(data) {
		var vol_date	=	[];
		var vol_value	=	[];
		var UvolChart 	=	document.getElementById('userDailyVol');
		
		var txns_value	=	[];
		var UtxnsChart	=	document.getElementById('userDailyTxns');
		
		
		
		data[1].forEach( async function(apiData) {
			if(apiData['date'] != "2022-05-12T00:00:00.000Z") {
				vol_date.push(apiData['date'].substr(0,10));
				vol_value.push(apiData['volume']);
				txns_value.push(apiData['txns']);
			}
						
		});
		
		var viewUserTvlChart	= new Chart(UvolChart, {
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
		
		
		var viewUserTxnsChart	= new Chart(UtxnsChart, {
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

// Search from transfers page
function searchFromTransfer(address) {
	$('#inputSearch').val(address);
	search();
}