var Web3 	= require('web3');
var http 	= require('http');
var mysql 	= require('mysql');

// Database information
var db = mysql.createConnection({
  		host: "db-stargate-api.c6tpqzhtt4dh.us-east-1.rds.amazonaws.com",
  		user: "admin",
  		password: "",
  		database: "stargate"
		});

var chainsList = [1,2,6,9,10,11,12];

function getNode(chainID) {
	switch(chainID) {
		case 1:
			var url	=	"https://mainnet.infura.io/v3/849acc30780b49e7a99228f5cfbda732";
			break;
		case 2:
			var url	=	"https://bsc-dataseed1.binance.org/";
			break;
		case 6:
			var url	=	"https://api.avax.network/ext/bc/C/rpc";
			break;	
		case 9:
			var url	=	"https://polygon-rpc.com/";
			break;
		case 10:
			var url	=	"https://arb1.arbitrum.io/rpc";
			break;
		case 11:
			var url	=	"https://mainnet.optimism.io/";
			break;
		case 12:
			var url	=	"https://rpcapi.fantom.network/";
			break;
			
	}
	return url;
}

function getSTGToken(chainID) {
	switch(chainID) {
		case 1:
			var url	=	"0xAf5191B0De278C7286d6C7CC6ab6BB8A73bA2Cd6";
			break;
		case 2:
			var url	=	"0xB0D502E938ed5f4df2E681fE6E419ff29631d62b";
			break;
		case 6:
			var url	=	"0x2F6F07CDcf3588944Bf4C42aC74ff24bF56e7590";
			break;	
		case 9:
			var url	=	"0x2F6F07CDcf3588944Bf4C42aC74ff24bF56e7590";
			break;
		case 10:
			var url	=	"0x6694340fc020c5E6B96567843da2df01b2CE1eb6";
			break;
		case 11:
			var url	=	"0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97";
			break;
		case 12:
			var url	=	"0x2F6F07CDcf3588944Bf4C42aC74ff24bF56e7590";
			break;
			
	}
	return url;
}

function chainName(chainID) {
	switch(chainID) {
		case 1:
			var name = "Ethereum";
			break;
		case 2:
			var name = "Binance";
			break;
		case 6:
			var name = "Avalanche";
			break;
		case 9:
			var name = "Polygon";
			break;
		case 10:
			var name = "Arbitrum";
			break;
		case 11:
			var name = "Optimism";
			break;
		case 12:
			var name = "Fantom ";
			break;
	}
	return name;
}

function getLPStaking(chainID) {
	switch(chainID) {
		case 1:
			var url	=	"0xB0D502E938ed5f4df2E681fE6E419ff29631d62b";
			break;
		case 2:
			var url	=	"0x3052A0F6ab15b4AE1df39962d5DdEFacA86DaB47";
			break;
		case 6:
			var url	=	"0x8731d54E9D02c286767d56ac03e8037C07e01e98";
			break;	
		case 9:
			var url	=	"0x8731d54E9D02c286767d56ac03e8037C07e01e98";
			break;
		case 10:
			var url	=	"0xeA8DfEE1898a7e0a59f7527F076106d7e44c2176";
			break;
		case 11:
			var url	=	"0x4a364f8c717cAAD9A442737Eb7b8A55cc6cf18D8";
			break;
		case 12:
			var url	=	"0x224D8Fd7aB6AD4c6eb4611Ce56EF35Dec2277F03";
			break;
			
	}
	return url;
}

function getVESTG(chainID) {
	switch(chainID) {
		case 1:
			var url	=	"0x0e42acBD23FAee03249DAFF896b78d7e79fBD58E";
			break;
		case 2:
			var url	=	"0xD4888870C8686c748232719051b677791dBDa26D";
			break;
		case 6:
			var url	=	"0xCa0F57D295bbcE554DA2c07b005b7d6565a58fCE";
			break;	
		case 9:
			var url	=	"0x3AB2DA31bBD886A7eDF68a6b60D3CDe657D3A15D";
			break;
		case 10:
			var url	=	"0xfBd849E6007f9BC3CC2D6Eb159c045B8dc660268";
			break;
		case 11:
			var url	=	"0x43d2761ed16C89A2C4342e2B16A3C61Ccf88f05B";
			break;
		case 12:
			var url	=	"0x933421675cDC8c280e5F21f0e061E77849293dba";
			break;
			
	}
	return url;
}

function getCommunityWallet(chainID) {
	switch(chainID) {
		case 1:
			var url	=	"0x65bb797c2B9830d891D87288F029ed8dACc19705";
			break;
		case 2:
			var url	=	"0x6e690075eedbc52244dd4822d9f7887d4f27442f";
			break;
		case 6:
			var url	=	"0x2b065946d41adf43bbc3baf8118ae94ed19d7a40";
			break;	
		case 9:
			var url	=	"0x47290de56e71dc6f46c26e50776fe86cc8b21656";
			break;
		case 10:
			var url	=	"0x9cd50907aeb5d16f29bddf7e1abb10018ee8717d";
			break;
		case 11:
			var url	=	"0x392ac17a9028515a3bfa6cce51f8b70306c6bd43";
			break;
		case 12:
			var url	=	"0x33b3639c51aba98776673a42b95a02e444a4a9e5";
			break;
			
	}
	return url;
}


function getTeamWallet(chainID) {
	switch(chainID) {
		case 1:
			var url = "0x8a27e7e98f62295018611dd681ec47c7d9ff633a";
			break;
	}
	return url;
}

var ABI 	= 	[{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"}];
var total	=	0;
var timenow	=	Math.floor(new Date().getTime()/1000);

async function calc() {
	for (var i = 0; i < chainsList.length; i++) {
	
		var chainID	=	chainsList[i];
		var token	=	getSTGToken(chainID);
		var name	=	chainName(chainID);
		var LPs		=	getLPStaking(chainID);
		var veSTG	=	getVESTG(chainID);
		var comm	=	getCommunityWallet(chainID);
		
		var web3 	 = new Web3(getNode(chainID));
		var contract = new web3.eth.Contract(ABI, token);
	
		if(i != 9) {
			await contract.methods.totalSupply().call({}, function(error, result) {
				db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','Total Supply','"+token+"','"+result/1e18+"', '"+timenow+"')"); 
				total = total+(result/1e18);
			});
		} else { }
		
		await contract.methods.balanceOf(LPs).call({}, function(error, result) {
			db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','LPstaking','"+LPs+"','-"+result/1e18+"', '"+timenow+"')");  
			total = total-(result/1e18);
		});
		
		await contract.methods.balanceOf(veSTG).call({}, function(error, result) {
			db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','veSTG staked','"+veSTG+"','-"+result/1e18+"', '"+timenow+"')");  
			total = total-(result/1e18);
		});
	
		await contract.methods.balanceOf(comm).call({}, function(error, result) {
			db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','Community wallet','"+comm+"','-"+result/1e18+"', '"+timenow+"')");  
			total = total-(result/1e18);
		});
	
	
	
		if(i == 0) {
			await contract.methods.balanceOf("0x8a27e7e98f62295018611dd681ec47c7d9ff633a").call({}, function(error, result) {
				db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','Team & Investor token wallet','0x8a27e7e98f62295018611dd681ec47c7d9ff633a','-"+result/1e18+"', '"+timenow+"')");  
				total = total-(result/1e18);
			});
	
			await contract.methods.balanceOf("0x4dFCAD285eF39FeD84e77eDf1B7DBC442565E55e").call({}, function(error, result) {
				db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','aaSTG - Community auction','0x4dFCAD285eF39FeD84e77eDf1B7DBC442565E55e','-"+result/1e18+"', '"+timenow+"')");  
				total = total-(result/1e18);
			});
			
		
			await contract.methods.balanceOf("0x45A01E4e04F14f7A4a6702c74187c5F6222033cd").call({}, function(error, result) {
				db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','aSTG - Launch auction','0x45A01E4e04F14f7A4a6702c74187c5F6222033cd','-"+result/1e18+"', '"+timenow+"')");  
				total = total-(result/1e18);
			});
		
			await contract.methods.balanceOf("0xAf5191B0De278C7286d6C7CC6ab6BB8A73bA2Cd6").call({}, function(error, result) {
				db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'"+name+"','STG Token','0xAf5191B0De278C7286d6C7CC6ab6BB8A73bA2Cd6','-"+result/1e18+"', '"+timenow+"')");  
				total = total-(result/1e18);
			});
			
			
		
		} else { }
		
		
		if(i == chainsList.length-1) {
			db.query("INSERT INTO v2_circulating_supply VALUES(NULL,'all', 'Total Circulating Supply', 'all','"+total+"','"+timenow+"') "); 
			db.query("DELETE FROM v2_circulating_supply WHERE timestamp < "+timenow+"");
			db.end();
		} else { }
	}
} 



db.connect();
calc();
