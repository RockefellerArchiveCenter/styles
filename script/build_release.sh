#!/usr/bin/env bash

if ! [ -z "$1" ]
  then
    mkdir dist/$1
    cp dist/main.min.css dist/$1/main.min.css
    cp dist/datatables-theme.min.css dist/$1/datatables-theme.min.css
    cp -r dist/js dist/$1/js
    cp -r dist/vendors dist/$1/vendors
    cp -r stylesheets/assets/ dist/
    cp -r stylesheets/assets/ dist/$1/
fi
