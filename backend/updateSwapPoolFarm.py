import sys,requests,json,calendar,time,mysql.connector,math

# Database connection
database = mysql.connector.connect(
  host="db-stargate-api.c6tpqzhtt4dh.us-east-1.rds.amazonaws.com",
  user="admin", 
  password="qt9axPhsCEBCfkfZVqAw", 
  database="stargate" )




# Get parameters - JSON
def get_parameters():
	arguments		= sys.argv[1]
	paramameters	= json.loads(arguments)
	return paramameters
	
# Get ETH Price
def get_eth_price():
	try:
		call	=	requests.get("https://www.binance.com/api/v3/avgPrice?symbol=ETHUSDT", timeout=10)
		json	=	call.json()
		price	=	json['price']
		return float(price)
	except:
		call	=	requests.get("https://ftx.com/api/futures/ETH-PERP", timeout=10)
		json	=	call.json()
		price	=	json['result']['last']
		return float(price)
	
	
# ----	Preparation		------------------------------------------------
params		=	get_parameters()
db			=	database.cursor()
DATA_TIME	=	0
IS_UPDATED	=	0
PAGE		=	0
TIME_START	=	calendar.timegm(time.gmtime())
SUBGRAPH	=	params["s"]
POOL_ID		=	params["poolID"]
CHAIN_ID	=	params["chainID"]
ETH_PRICE	=	get_eth_price()
# ------------------------------------------------------------------------

# Call thegraph.com API
def call_thegraph(subgraph,query,table):
	root	=	"https://api.thegraph.com/subgraphs/name/"
	name	=	subgraph
	url		=	root+name
	call = requests.post(url, json={'query': query}, timeout=30)
	if call.status_code == 200:
		json	=	call.json()
		error	=	json.get("errors")
		if error:
			print("Error 001")
			print(error)
			database.close()
			exit()
		else:
			return json["data"][table]
	else:
		print("Error 001")
		database.close()
		exit()
	

# Get real poolID for farming
def get_real_poolID(chainID,poolID):
	# ETH ( USDC: 1, USDT: 2, ETH: 13)
	if chainID == 1:
		if poolID == 0:
			real_poolID = 1
		elif poolID == 1:
			real_poolID = 2
		elif poolID == 2:
			real_poolID	= 13
		else:
			real_poolID = 0
	
	# BSC	( USDT: 2, BUSD: 5)
	elif chainID == 2:
		if poolID == 0:
			real_poolID = 2
		elif poolID == 1:
			real_poolID = 5
		else:
			real_poolID = 0
			
	# ARBITRUM	( USDC: 1, USDT: 2, ETH: 13)
	elif chainID == 10:
		if poolID == 0:
			real_poolID = 1
		elif poolID == 1:
			real_poolID = 2
		elif poolID == 2:
			real_poolID = 13
		else:
			real_poolID = 0
			
	# OPTIMISM	-	( USDC: 1, ETH: 13)
	elif chainID == 10:
		if poolID == 0:
			real_poolID = 1
		elif poolID == 2:
			real_poolID = 13
		else:
			real_poolID = 0
					
	else:
		if poolID == 0:
			real_poolID = 1
		elif poolID == 1:
			real_poolID = 2
		else:
			real_poolID = 0
	return str(real_poolID)
	
	
	

# Generate query for each type of subgraph
# init with page,start,stop = 0
def get_subgraph_query(conf,page,start,stop):
	# Swap
	if conf == 1:
		if start == 0 and start == 0 and stop == 0:
			subquery	=	"{ allSwaps(first:1,orderBy:timestamp,orderDirection:asc) { timestamp } }"
		else:
			subquery	=	"{ allSwaps(first:1000,skip:"+str(page*1000)+",orderBy:timestamp,orderDirection:desc,where:{timestamp_lte:"+str(start)+",timestamp_gt:"+str(stop)+"}) { dstChainId dstPoolId amountSD from eqReward eqFee protocolFee lpFee blockNumber timestamp txHash } }"
		table		=	"allSwaps"
	# Burn / Mint
	elif conf == 2:
		if start == 0 and start == 0 and stop == 0:
			subquery	=	"{ actions(first:1,orderBy:timestamp,orderDirection:asc) { timestamp } }"
		else:
			subquery	=	"{ actions(first:1000,skip:"+str(page*1000)+",orderBy:timestamp,orderDirection:desc,where:{timestamp_lte:"+str(start)+",timestamp_gt:"+str(stop)+"}) { event_name amountLP amountSD mintFeeAmountSD from to blockNumber timestamp txHash } }"
		table		=	"actions"
	# Farm 
	elif conf == 3:
		if start == 0 and start == 0 and stop == 0:
			subquery	=	"{ actions(first:1,orderBy:timestamp,orderDirection:asc) { timestamp } }"
		else:
			subquery	=	"{ actions(first:1000,skip:"+str(page*1000)+",orderBy:timestamp,orderDirection:desc,where:{timestamp_lte:"+str(start)+",timestamp_gt:"+str(stop)+"}) { event_name amountLP poolID user blockNumber timestamp txHash } }"
		table		=	"actions"
	else:
		subquery	=	"Error 002"
		print(subquery)
		database.close()
		exit()
	return [subquery,table]



# Get USD Price ( eth & decimals handle here )
def get_usd_price(amount):
	# Chain Ethereum : ETH 
	if CHAIN_ID == 1 and POOL_ID == 13:
		decimals = 1e18
	# Chain BSC : BUSD / USDT / USDD
	# elif CHAIN_ID == 2:
	#	decimals = 1e18
	# Chain Arbitrum : ETH
	elif CHAIN_ID == 10 and POOL_ID == 13:
		decimals = 1e18
	elif CHAIN_ID == 11 and POOL_ID == 13:
		decimals = 1e18
	else:
		decimals = 1e6
		
	if POOL_ID == 13:
		# Get ETH Price
		usd_price	=	(amount/decimals)*ETH_PRICE
		return usd_price
	else:
		# Stablecoin price
		usd_price	=	(amount/decimals)
		return usd_price
		 


# Generate SQL Query to insert / verif / update
def get_data_sql_query(conf,txHash,data):
	if conf == 1:
		amountSD				=	str(data["amountSD"])
		txFrom					=	str(data["from"])
		eqFee					=	str(data["eqFee"])
		eqReward				=	str(data["eqReward"])
		lpFee					=	str(data["lpFee"])
		protocolFee				=	str(data["protocolFee"])
		destination_chainID		=	str(data["dstChainId"])
		destination_poolID		=	str(data["dstPoolId"])
		evt_block_time			=	str(data["timestamp"])
		evt_block_number		=	str(data["blockNumber"])
		totalAmount				=	math.floor(float(data["amountSD"])+float(data["eqFee"])+float(data["lpFee"])+float(data["protocolFee"]))
		realAmount				=	str(totalAmount)
		
		# Get USD PRICE for ETH
		usd_amount				=	str(get_usd_price(totalAmount))
			
		query					=	'SELECT id FROM v2_transfers WHERE MATCH(evt_TxHash) AGAINST("'+txHash+'")'
		query_insertion			=	'INSERT INTO v2_transfers VALUES (NULL, "'+txHash+'", "'+evt_block_number+'", "'+evt_block_time+'", "'+str(params["c"])+'", "'+str(CHAIN_ID)+'", "'+str(POOL_ID)+'", "'+destination_chainID+'", "'+destination_poolID+'", "'+str(realAmount)+'", "'+eqFee+'", "'+eqReward+'", "'+lpFee+'", "'+protocolFee+'", "'+amountSD+'", "'+txFrom+'", "'+txFrom+'", "'+realAmount+'", "'+str(ETH_PRICE)+'", "'+usd_amount+'" )'
		query_update			=	None
		
		return [query,query_insertion,query_update]	
			
	elif conf == 2:
		evt_block_number		=	str(data["blockNumber"])
		evt_block_time			=	str(data["timestamp"])
		evt_name				=	str(data["event_name"])
		amountSD				=	str(data["amountSD"])
		amountLP				=	str(data["amountLP"])
		txFrom					=	str(data["from"])
		txTo					=	str(data["to"])
		mintFeeAmountSD			=	str(data["mintFeeAmountSD"])
		
		query					=	'SELECT id FROM v2_pools WHERE MATCH(evt_TxHash) AGAINST("'+txHash+'")'
		query_insertion			=	'INSERT INTO v2_pools VALUES (NULL, "'+txHash+'", "'+evt_block_number+'", "'+evt_block_time+'", "'+evt_name+'", "'+str(params["c"])+'", "'+str(params["chainID"])+'", "'+str(params["poolID"])+'", "'+txFrom+'", "'+txTo+'", "'+amountLP+'", "'+amountSD+'", "'+mintFeeAmountSD+'" )'
		query_update			=	None
		
		return [query,query_insertion,query_update]
	
	
	elif conf == 3:
		evt_block_number		=	str(data["blockNumber"])
		evt_block_time			=	str(data["timestamp"])
		evt_name				=	str(data["event_name"])
		amountLP				=	str(data["amountLP"])
		user					=	str(data["user"])
		poolID					=	int(data["poolID"])
		real_poolID				=	get_real_poolID(params["chainID"],poolID)
		
		query					=	'SELECT id FROM v2_farms WHERE MATCH(evt_TxHash) AGAINST("'+txHash+'")'
		query_insertion			=	'INSERT INTO v2_farms VALUES (NULL, "'+txHash+'", "'+evt_block_number+'", "'+evt_block_time+'", "'+evt_name+'", "'+str(params["c"])+'", "'+str(params["chainID"])+'", "'+real_poolID+'", "'+amountLP+'", "'+user+'" )'
		query_update			=	None
		
		return [query,query_insertion,query_update]
	else:
		query	=	"Error 003"
		print(query)
		database.close()
		exit()




# Init new subgraph ?
try:
	INIT	=	params["init"]
	if INIT == 1:
		GRAPH_QUERY	=	get_subgraph_query(params["conf"],0,0,0)
		GRAPH_CALL	=	call_thegraph(SUBGRAPH, GRAPH_QUERY[0], GRAPH_QUERY[1])
		TIME_STOP	=	int(GRAPH_CALL[0]["timestamp"])

		db.execute('INSERT INTO v2_params VALUES(NULL, "'+params["t"]+'", "'+GRAPH_CALL[0]["timestamp"]+'")')
		database.commit()
		
	else:
		print("Please change the value of init")
		exit()
except:
	INIT	=	0

finally:
	db.execute('SELECT Value FROM v2_params WHERE Name = "'+params["t"]+'" ORDER BY id DESC LIMIT 0,1')
	result		=	db.fetchall()
	TIME_STOP	=	math.floor(result[0][0])	#1652379463 for test
	#print(TIME_STOP)
	#database.close()
	#exit()

# Start indexing
while PAGE <= 5:
	GRAPH_QUERY	=	get_subgraph_query(params["conf"],PAGE,TIME_START,TIME_STOP)
	GRAPH_CALL	=	call_thegraph(SUBGRAPH, GRAPH_QUERY[0], GRAPH_QUERY[1])

	# Avoid infinite loop 
	if not GRAPH_CALL:
		database.close()
		exit()

	# For each data
	for data in GRAPH_CALL:
		# Retrieve data
		DATA_TIME			=	data["timestamp"]
		DATA_TX_HASH		=	data["txHash"]
		
		# Update table with the latest timestamp
		if IS_UPDATED == 0:
			IS_UPDATED = 1
			db.execute('UPDATE v2_params SET Value = "'+DATA_TIME+'" WHERE Name = "'+params["t"]+'" ')
			database.commit()
		
		# Verification to avoid duplicate entries
		DATA_SQL			=	get_data_sql_query(params["conf"],DATA_TX_HASH,data)
		db.execute(DATA_SQL[0])
		result_verif		=	db.fetchone()
		

		# New entry  = insert
		if result_verif is None:
			db.execute(DATA_SQL[1])
			database.commit()
		
		# Old entry	 = update
		#else:
		#	db.execute(DATA_SQL[1])
		#	database.commit()
		
		
		# Timestamp
		if int(DATA_TIME) <= TIME_STOP:
			database.close()
			exit()
	
	# Handle subgraph pagination limitation
	if 	PAGE <= 4:
		PAGE+=1
	else:
		PAGE = 0
		TIME_START = int(DATA_TIME)

# Close database
database.close()
