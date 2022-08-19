#!/bin/sh
# ETHEREUM ------------------

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 1, \"poolID\":1, \"t\": \"pool_usdc_last_action\", \"s\": \"goldennaim/stargate-pool-usdc\", \"c\": \"0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 1, \"poolID\":2, \"t\": \"pool_usdt_last_action\", \"s\": \"goldennaim/stargate-pool-usdt\", \"c\": \"0x38EA452219524Bb87e18dE1C24D3bB59510BD783\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 1, \"poolID\":13, \"t\": \"pool_eth_last_action\", \"s\": \"kyle-layerzero/stargate-pool-eth\", \"c\": \"0x38EA452219524Bb87e18dE1C24D3bB59510BD783\"}" 2>&1 &

sleep 2
# BINANCE SMART CHAIN	-----

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 2, \"poolID\":2, \"t\": \"bsc_pool_usdc_last_action\", \"s\": \"goldennaim/bsc-stargate-pool-usdt\", \"c\": \"0x9aA83081AA06AF7208Dcc7A4cB72C94d057D2cda\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 2, \"poolID\":5, \"t\": \"bsc_pool_busd_last_action\", \"s\": \"goldennaim/bsc-stargate-pool-busd\", \"c\": \"0x98a5737749490856b401DB5Dc27F522fC314A4e1\"}" 2>&1 &

sleep 2
# AVALANCHE	-----------------

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 6, \"poolID\":1, \"t\": \"avalanche_pool_usdc_last_action\", \"s\": \"goldennaim/avalanche-stargate-pool-usdc\", \"c\": \"0x1205f31718499dBf1fCa446663B532Ef87481fe1\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 6, \"poolID\":2, \"t\": \"avalanche_pool_busd_last_action\", \"s\": \"goldennaim/avalanche-stargate-pool-usdt\", \"c\": \"0x29e38769f23701A2e4A8Ef0492e19dA4604Be62c\"}" 2>&1 &

sleep 2
# POLYGON	-----------------

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 9, \"poolID\":1, \"t\": \"polygon_pool_usdc_last_action\", \"s\": \"goldennaim/polygon-stargate-pool-usdc\", \"c\": \"0x1205f31718499dBf1fCa446663B532Ef87481fe1\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 9, \"poolID\":2, \"t\": \"polygon_pool_busd_last_action\", \"s\": \"goldennaim/polygon-stargate-pool-usdt\", \"c\": \"0x29e38769f23701A2e4A8Ef0492e19dA4604Be62c\"}" 2>&1 &

sleep 2
# ARBITRUM	-----------------

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 10, \"poolID\":1, \"t\": \"arbitrum_pool_usdc_last_action\", \"s\": \"goldennaim/arbitrum-stargate-pool-usdc\", \"c\": \"0x892785f33CdeE22A30AEF750F285E18c18040c3e\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 10, \"poolID\":2, \"t\": \"arbitrum_pool_usdc_last_action\", \"s\": \"goldennaim/arbitrum-stargate-pool-usdt\", \"c\": \"0xB6CfcF89a7B22988bfC96632aC2A9D6daB60d641\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 10, \"poolID\":13, \"t\": \"arbitrum_pool_eth_last_action\", \"s\": \"kyle-layerzero/arbitrum-stargate-pool-eth\", \"c\": \"0x915A55e36A01285A14f05dE6e81ED9cE89772f8e\"}" 2>&1 &

sleep 2
# OPTIMISM	-----------------

python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 11, \"poolID\":1, \"t\": \"optimism_pool_usdc_last_action\", \"s\": \"goldennaim/optimism-stargate-pool-usdc\", \"c\": \"0xDecC0c09c3B5f6e92EF4184125D5648a66E35298\"}" 2>&1 &
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 11, \"poolID\":13, \"t\": \"optimism_pool_eth_last_action\", \"s\": \"kyle-layerzero/optimism-stargate-pool-eth\", \"c\": \"0xd22363e3762cA7339569F3d33EADe20127D5F98C\"}" 2>&1 &

sleep 2
# FANTOM	-----------------
python3 updateSwapPoolFarm.py "{ \"init\":1, \"conf\":2, \"chainID\": 12, \"poolID\":1, \"t\": \"fantom_pool_usdc_last_action\", \"s\": \"goldennaim/fantom-stargate-pool-usdc\", \"c\": \"0x12edeA9cd262006cC3C4E77c90d2CD2DD4b1eb97\"}" 2>&1 &
