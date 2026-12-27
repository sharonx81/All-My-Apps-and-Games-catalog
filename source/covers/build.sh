#!/bin/bash
# Rebuilds the pictures in img/. Needs Node.js with Playwright, Python with Pillow,
# and clones of Exploded-3D and walk-west-rishon. Usage: source/covers/build.sh <folder of the clones>
set -e
here=$(cd "$(dirname "$0")" && pwd)
node "$here/shoot.js" "$here/../../img"
python3 "$here/crop.py" "$1" "$here/../../img"
