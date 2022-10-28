function showTransfers() {

	$.get(API_URL+"action=getTransfers", async function(data) {
		$('.trTransfers').remove();
		
		var result_number	=	data[0]['number_of_results'];
		
		data[1].forEach( async function(apiData) {
		
			var txTimestamp	=	apiData['timestamp']*1000;
			var txDate 		= 	new Date(txTimestamp);
			var showDate	= 	txDate.getFullYear()+"/"+(txDate.getMonth()+1)+"/"+txDate.getDate()+" "+txDate.getHours()+":"+txDate.getMinutes();
							
			if(apiData['srcPoolID'] == 13) { decimals 	= 1e18; mul	=	ETH_PRICE;pref = "Ξ"; decimalss = 1e18; } 
			else if(apiData['srcChainID'] == 2) { decimals = 1e18; mul = 1; decimalss = 1e6; pref = "$"; }
			else { decimals = 1e6; mul = 1; decimalss = 1e6; pref = "$"; }
				
			$('#transfersResultTxs').append('<tr onClick="showTransactionReport(\''+apiData["txHash"]+'\', \''+apiData["usd_value"]+'\', \''+apiData["timestamp"]+'\', \''+apiData["txFrom"]+'\', \''+apiData["srcChainID"]+'\', \''+apiData["dstChainID"]+'\', \'full\');" class="trTransfers trUserTx" style="cursor:pointer,color:white;font-size:13px;padding:10px;"> <td class="tdHome" style="text-align:center;"><table><tr><td><img src="./img/'+apiData['srcChainID']+'.svg" style="height:20px;" /></td><td><i class="fa fa-chevron-right"></i></td><td><img src="./img/'+apiData['dstChainID']+'.svg" style="height:20px;" /></tr></table></td><td class="tdHome">'+showDate+'</td>  <td class="tdHome"><img src="./img/tokens/'+apiData['srcChainID']+'_'+apiData['srcPoolID']+'.png" style="width:20px;"></td> <td class="tdHome"><i class="fa-duotone fa-clone" onClick="navigator.clipboard.writeText(\''+apiData['txHash']+'\'); " style="opacity:0.7;cursor:pointer;"></i> &nbsp; '+apiData['txHash'].substr(0,7)+'...'+apiData['txHash'].substr(-7,7)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['lpFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue"  style="opacity:0.5;" >'+pref+'</span>'+(apiData['eqReward']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['eqFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue" >'+pref+'</span>'+(apiData['protocolFee']/decimalss).toFixed(4)+'</td> <td class="tdHome"><span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(apiData['usd_value'])+' </span></td> </tr>');
				
					
		});
	
	});
	
}


function advancedSearch() {
	var min_usd_value	=	$('#min_amount').val();
	var max_usd_value	=	$('#max_amount').val();
	var min_date		=	new Date($('#min_date').val()).getTime()/1000;
	var max_date		=	new Date($('#max_date').val()).getTime()/1000;
	var from_chain		=	$('#from_chainID').val();
	var to_chain		=	$('#to_chainID').val();
	var from_pool		=	$('#from_poolID').val();
	var to_pool			=	$('#to_poolID').val();
	
	
	
	
	$('.trTransfers').remove();
	$('#transfersResultTxs').append('<tr class="trTransfers"><td colspan=11"><br/><br/><br/><br/><center><i class="fa-thin fa-spinner-third fa-spin" style="font-size:83px;"></i><div style="margin-top:10px;">loading...</div></center></td></tr>');

	if(min_usd_value == 0) { var minUSD = ""; } else { var minUSD = "&min_value="+min_usd_value; }
	if(max_usd_value == 0) { var maxUSD = ""; } else { var maxUSD = "&max_value="+max_usd_value; }
	if(from_chain == 0) { var chainID = ""; } else { var chainID = "&chainID="+from_chain; }
	if(from_pool == 0) { var poolID = ""; } else { var poolID = "&srcPoolID="+from_pool; }
	if(to_chain == 0) { var dstChainID = ""; } else { var dstChainID = "&dstChainID="+to_chain; }
	if(to_pool == 0) { var dstPoolID = ""; } else { var dstPoolID = "&dstPoolID="+to_pool; }
	
	var minDate	=	"&startDate="+min_date;
	var maxDate	=	"&endDate="+max_date;
	
		
	$.get(API_URL+"action=getTransfers"+chainID+""+poolID+""+dstChainID+""+dstPoolID+""+minDate+""+maxDate+""+minUSD+""+maxUSD+"", async function(data) {
		$('.trTransfers').remove();
		
		var result_number	=	data[0]['number_of_results'];
		
		data[1].forEach( async function(apiData) {
		
			var txTimestamp	=	apiData['timestamp']*1000;
			var txDate 		= 	new Date(txTimestamp);
			var showDate	= 	txDate.getFullYear()+"/"+(txDate.getMonth()+1)+"/"+txDate.getDate()+" "+txDate.getHours()+":"+txDate.getMinutes();
							
			if(apiData['srcPoolID'] == 13) { decimals 	= 1e18; mul	=	ETH_PRICE;pref = "Ξ"; decimalss = 1e18; } 
			else if(apiData['srcChainID'] == 2) { decimals = 1e18; mul = 1; decimalss = 1e6; pref = "$"; }
			else { decimals = 1e6; mul = 1; decimalss = 1e6; pref = "$"; }
				
			$('#transfersResultTxs').append('<tr onClick="showTransactionReport(\''+apiData["txHash"]+'\', \''+apiData["usd_value"]+'\', \''+apiData["timestamp"]+'\', \''+apiData["txFrom"]+'\', \''+apiData["srcChainID"]+'\', \''+apiData["dstChainID"]+'\', \'full\');" class="trTransfers trUserTx" style="cursor:pointer,color:white;font-size:13px;padding:10px;"> <td class="tdHome" style="text-align:center;"><table><tr><td><img src="./img/'+apiData['srcChainID']+'.svg" style="height:20px;" /></td><td><i class="fa fa-chevron-right"></i></td><td><img src="./img/'+apiData['dstChainID']+'.svg" style="height:20px;" /></tr></table></td><td class="tdHome">'+showDate+'</td>  <td class="tdHome"><img src="./img/tokens/'+apiData['srcChainID']+'_'+apiData['srcPoolID']+'.png" style="width:20px;"></td> <td class="tdHome"><i class="fa-duotone fa-clone" onClick="navigator.clipboard.writeText(\''+apiData['txHash']+'\'); " style="opacity:0.7;cursor:pointer;"></i> &nbsp; '+apiData['txHash'].substr(0,7)+'...'+apiData['txHash'].substr(-7,7)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['lpFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue"  style="opacity:0.5;" >'+pref+'</span>'+(apiData['eqReward']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue">'+pref+'</span>'+(apiData['eqFee']/decimalss).toFixed(4)+'</td> <td class="tdHome" style="opacity:0.5;"><span class="blue" >'+pref+'</span>'+(apiData['protocolFee']/decimalss).toFixed(4)+'</td> <td class="tdHome"><span class="blue">$</span>'+Intl.NumberFormat('en-US', {}).format(apiData['usd_value'])+' </span></td> </tr>');
				
					
		});
	
	});

}