#!/bin/sh
# ETHEREUM ------------------

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 1, \"poolID\":0, \"t\": \"farms_last_action\", \"s\": \"goldennaim/stargate-lps\", \"c\": \"0xB0D502E938ed5f4df2E681fE6E419ff29631d62b\"}" 2>&1 &

sleep 2
# BINANCE SMART CHAIN	-----

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 2, \"poolID\":0, \"t\": \"bsc_farms_last_action\", \"s\": \"goldennaim/bsc-stargate-lps\", \"c\": \"0x3052A0F6ab15b4AE1df39962d5DdEFacA86DaB47\"}" 2>&1 &

sleep 2
# AVALANCHE	-----------------

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 6, \"poolID\":0, \"t\": \"avalanche_farms_last_action\", \"s\": \"goldennaim/avalanche-stargate-lps\", \"c\": \"0x8731d54E9D02c286767d56ac03e8037C07e01e98\"}" 2>&1 &

sleep 2
# POLYGON	-----------------

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 9, \"poolID\":0, \"t\": \"polygon_farms_last_action\", \"s\": \"goldennaim/polygon-stargate-lps\", \"c\": \"0x8731d54E9D02c286767d56ac03e8037C07e01e98\"}" 2>&1 &

sleep 2
# ARBITRUM	-----------------

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 10, \"poolID\":0, \"t\": \"arbitrum_farms_last_action\", \"s\": \"goldennaim/arbitrum-stargate-lps\", \"c\": \"0xeA8DfEE1898a7e0a59f7527F076106d7e44c2176\"}" 2>&1 &

sleep 2
# OPTIMISM	-----------------

python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 11, \"poolID\":0, \"t\": \"optimism_farms_last_action\", \"s\": \"goldennaim/optimism-stargate-lps\", \"c\": \"0x4a364f8c717cAAD9A442737Eb7b8A55cc6cf18D8\"}" 2>&1 &

sleep 2
# FANTOM	-----------------
python3 updateSwapPoolFarm.py "{  \"init\":1, \"conf\":3, \"chainID\": 12, \"poolID\":0, \"t\": \"fantom_farms_last_action\", \"s\": \"goldennaim/fantom-stargate-lps\", \"c\": \"0x224D8Fd7aB6AD4c6eb4611Ce56EF35Dec2277F03\"}" 2>&1 &
