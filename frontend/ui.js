// ---- Loading ----
var loadSearchInterval = 0;
var circleArray = document.getElementsByClassName("circle");
var angle = 0;

chargearray();

function rotateLogo() {
	angle = angle + 10;
    chargearray();
}

function chargearray () {
    for (var i = 0, j = circleArray.length; i < j; i++) {
        var circle = circleArray[i];
        var circleAngle = parseInt (circle.dataset.angle);
        var totalAngle = angle + circleAngle
        var style = "rotate(" + totalAngle + "deg) translate(60px)";
        totalAngle = - totalAngle;
        style = style + " rotate(" + totalAngle + "deg)"
        circle.style.webkitTransform = style;
        circle.style.Transform = style;
    }
}
// ---- Loading ----


// Detect enter to search
$('#inputSearch').on('keypress',function(e) {
    	if(e.which == 13) {
        	search();
    	}
});

// Escape & Backspace
$('body').on('keyup',function(e) {
    	if(e.key == "Escape") {
        	hidePopup();
    	}

    	else if(e.keyCode == 8 && !$("#inputSearch").is(":focus")
    			&& !$("#min_amount").is(":focus") && !$("#max_amount").is(":focus") 
    			&& !$("#min_date").is(":focus") && !$("#max_date").is(":focus") ) {
    		backToHome(1);
    	}
});

// Show Transaction Report
function showTransactionReport(hash, amount, timestamp, from, chainID, dstChainID, viewMode) {

	$('#titlePopup').html('Transaction report');
	$('#insidePopup').html('');
	
	if(viewMode == undefined) { 
		$('#popupContent').css('height', '240px');
		$('#insidePopup').html('<center> <span id="popupTxHash" style="font-family:\'Courier new\';font-weight:bold;background-color:white;color:black;padding:2px;">'+hash+'</span> <table border="0"> <tr> <td style="padding:5px;"><img id="popupSrcChainID" src="#" style="width:30px;" /></td> <td style="padding:5px;"><i class="fa-duotone fa-chevrons-right" /></td> <td style="padding:5px;"><h2 id="popupAmount"></h2></td> <td style="padding:5px;"><i class="fa-duotone fa-chevrons-right" /></td> <td style="padding:5px;"><img id="popupDstChainID" src="#" style="width:30px;" /></td> </tr> </table> <span id="popupDate"></span> | From : <span id="popupUser"></span> </center>');
	} else {
		$('#popupContent').css('height', '260px');
		$('#insidePopup').html('<center> <span id="popupTxHash" style="font-family:\'Courier new\';font-weight:bold;background-color:white;color:black;padding:2px;">'+hash+'</span> <table border="0"> <tr> <td style="padding:5px;"><img id="popupSrcChainID" src="#" style="width:30px;" /></td> <td style="padding:5px;"><i class="fa-duotone fa-chevrons-right" /></td> <td style="padding:5px;"><h2 id="popupAmount"></h2></td> <td style="padding:5px;"><i class="fa-duotone fa-chevrons-right" /></td> <td style="padding:5px;"><img id="popupDstChainID" src="#" style="width:30px;" /></td> </tr> </table> <span id="popupDate"></span> | From : <span id="popupUser"></span> <br/><br/><br/> <span onClick="searchFromTransfer(\''+from+'\')" style="cursor:pointer;background-color: white;color: black;padding: 7px;border-radius: 2px;font-family: \'Open Sans\';font-size: 13px;">View user profil</span></center>');

	}
	
	$('#popupTxHash').html(hash);
	$('#popupAmount').html('$'+Intl.NumberFormat('en-US', {}).format(amount));
		
	var txDate 		= 	new Date(timestamp*1000);
	var showDate	= 	txDate.getFullYear()+"/"+(txDate.getMonth()+1)+"/"+txDate.getDate()+" "+txDate.getHours()+":"+txDate.getMinutes();
		
	$('#popupDate').html(showDate);
	$('#popupUser').html(from);
	$('#popupSrcChainID').attr('src', './img/'+chainID+'.svg');
	$('#popupDstChainID').attr('src', './img/'+dstChainID+'.svg');
		
	$('#bgPopup').fadeIn();
	$('#popupContent').show('slide', {direction: "up"}, 500);						
}

// Show and Hide popup
function showPopup(id) {
	if(id == 1) {
		$('#titlePopup').html('Search error');
		$('#insidePopup').html('<center><i class="fa-thin fa-circle-x" style="opacity:1;font-size: 60px; margin-top: 0px;color:#d93939;"></i><br/><br/> <span style="font-family:\'Open Sans\', monospace;">Your input is <b style="color:#d93939;">not</b> <br/>a valid address / transaction hash</span> <br/><br/></center>');
		$('#bgPopup').fadeIn();
		$('#popupContent').show('slide', {direction: "up"}, 500);		
	}
	
	else if(id == 2) {
		loadSearchInterval	=	setInterval('rotateLogo();', 20);
		$('#titlePopup').html('');
		$('#insidePopup').html('<center> <div class="circle-big"> <div class="circle one" data-angle=270></div> <div class="circle two" data-angle=330></div> <div class="circle three" data-angle=30></div> <div class="circle four" data-angle=90></div> <div class="circle five" data-angle=150></div> <div class="circle six" data-angle=210></div> </div> <br/><br/><br/><br/> <span style="font-family:\'Open Sans\';font-size:22px;margin-left:40px;">Loading...</span> </center>');
		$('#bgPopup').show();
		$('#popupContent').show();	
	}
	
	else if(id == 3) {
		$('#titlePopup').html('Search error');
		$('#insidePopup').html('<center><i class="fa-thin fa-circle-x" style="opacity:1;font-size: 60px; margin-top: 0px;color:#d93939;"></i><br/><br/> <span style="font-family:\'Open Sans\', monospace;"><b style="color:#d93939;">Nothing</b> <br/>has been found. <br/><br/></center>');
		$('#bgPopup').fadeIn();
		$('#popupContent').show('slide', {direction: "up"}, 500);		
	}
	
	else { }
		
}

function hidePopup() {
	$('#bgPopup').hide();
	$('#popupContent').hide();
}


function viewTransfers() {
	$('.leftListActive').attr('class', 'leftListInactive'); 
	$(this).attr('class', 'leftListActive');
	
	
	$('#contentHome').hide();
	$('#contentUserProfil').hide();
	$('#contentTransfers').fadeIn();
	
	
	$('#userLeftBar').hide('slide');
	$('#transfersLeftBar').show('slide');
    $('#leftHide').css('opacity', '0.3');
    
    showTransfers();
}

function viewMenu(id) {
	if($('#menu_transfers_'+id).is(":visible")) {
		$('#menu_transfers_'+id).hide('slide', {direction: 'up'}, 200);
	} else {
		$('.selectorChain').hide();
		$('#menu_transfers_'+id).show('slide', {direction: 'up'}, 200);
	}
	
}


function transfersUpdate(input, value, uid, content) {
	$('#'+input+'').val(value);
	$('#top_menu_transfers_'+uid).html(content);
	$('.selectorChain').hide();
}

$( "#advancedUSDAmount" ).slider({
	range: true,
    min: 0,
    max: 1000000,
    step: 10000,
    values: [ 0, 1000000],
	slide: function(event,ui) {
		$('#min_amount').val(ui.values[0]);
		$('#max_amount').val(ui.values[1]);
	}
});


$( "#advancedRangeDate" ).slider({
	range: true,
    min: new Date('2022/03/17').getTime() / 1000,
    max: (Date.now()+86400000) / 1000,
    step: 86400,
    values: [ new Date('2022/03/17').getTime() / 1000, (Date.now()+86400000) / 1000 ],
	slide: function(event,ui) {
		
		var min_date	=	new Date(ui.values[0]*1000);
		var txt_min		=	min_date.getFullYear()+"/"+(min_date.getMonth()+100).toString().slice(-2)+"/"+(min_date.getDate()+100).toString().slice(-2);
		$('#min_date').val(txt_min);
		
		var max_date	=	new Date(ui.values[1]*1000);
		var txt_max		=	max_date.getFullYear()+"/"+(max_date.getMonth()+100).toString().slice(-2)+"/"+(max_date.getDate()+100).toString().slice(-2);
		$('#max_date').val(txt_max);
		
		// new Date(txt_min).getTime()/1000;
    }
});

var today			=	Date.now();
var date_today		=	new Date(today);
var text_date_td	=	date_today.getFullYear()+"/"+(date_today.getMonth()+100).toString().slice(-2)+"/"+(date_today.getDate()+100).toString().slice(-2);

$('#min_date').val('2022/03/17');
$('#max_date').val(text_date_td);

$('#min_amount').on('keyup',function(e) {
	$( "#advancedUSDAmount" ).slider( "values", 0, $('#min_amount').val());
	$( "#advancedUSDAmount" ).slider( "values", 1, $('#max_amount').val());
});

$('#max_amount').on('keyup',function(e) {
	$( "#advancedUSDAmount" ).slider( "values", 0, $('#min_amount').val());
	$( "#advancedUSDAmount" ).slider( "values", 1, $('#max_amount').val());
});
