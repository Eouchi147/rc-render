#!/bin/bash
# one job at a time; takes come back as commits on my branch; stops at the first job with no takes
cd /home/user/rc-render/shorts; K=/home/user/kinoforge; BR=claude/project-thread-howbsv; T=$K/social/busier-stories/rc/takes
wait_run() { sha=$1; n=$2; for k in $(seq 150); do r=$(gh api "repos/Eouchi147/kinoforge/actions/runs?head_sha=$sha&per_page=10" --jq '.workflow_runs[]|select(.name=="rc-voices")|.status+" "+(.conclusion//"")+" "+(.id|tostring)'); case "$r" in completed*) echo "$(date -u +%T) $n $r"; break;; esac; sleep 40; done; git -C $K pull -q --rebase origin $BR; echo "takes in the branch: $(ls $T | wc -l)"; }
job() { n=$1; t=$2; shift 2; git -C $K pull -q --rebase origin $BR; python3 tools/takes.py $K $n "$@"; git -C $K add social/busier-stories/rc social/busier-stories/stories
 git -C $K -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Voices: batch 21, $t

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01DYEKNA8Tyc3aFdVvprPBBN"; git -C $K push -q origin $BR; sha=$(git -C $K rev-parse HEAD); echo "$(date -u +%T) $n pushed $sha"; wait_run $sha $n
 m=0; for i in "$@"; do ls $T/${i}__* >/dev/null 2>&1 || { m=$((m+1)); echo "no take: $i"; }; done; [ $m -gt 3 ] && { echo "stop at $n"; exit 1; }; }
# use: job <new job name> "<text>" <film ids>, one line per job
