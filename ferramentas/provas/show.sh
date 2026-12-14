#!/bin/sh
# show.sh file a b  -> numbered raw lines, cut to 70 chars, skipping bare line numbers
awk -v a=$2 -v b=$3 -v W=${4:-70} 'NR>=a && NR<=b && $0 !~ /^[0-9][0-9]$/ {printf "%d|%s\n", NR, substr($0,1,W)}' $1
