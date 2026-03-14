#!/usr/bin/env sh

# abort on errors
set -e

# build
echo "Building the portfolio for production..."
npm run build

# navigate into the build output directory
cd dist

# if you are deploying to a custom domain
# echo 'www.example.com' > CNAME

echo "Deployment build prepared in /dist directory."
echo "To deploy to GitHub Pages, you can run:"
echo "git init"
echo "git checkout -B main"
echo "git add -A"
echo "git commit -m 'deploy'"
echo "git push -f git@github.com:Sanjana-2306/<repo-name>.git main:gh-pages"

cd -
