#!/bin/sh
# Builds and publishes dist/ to the gh-pages branch of isaiahbjork/amara-quist
# as one fresh commit (force-pushed, so the branch never carries old history).
set -e
REPO=isaiahbjork/amara-quist
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="Isaiah B." -c user.email="isaiahbjork@users.noreply.github.com" commit -qm "Deploy"
git push -qf "https://github.com/$REPO.git" gh-pages
rm -rf .git
