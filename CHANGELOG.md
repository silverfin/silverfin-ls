# Changelog

All notable changes to silverfin-ls are listed here, newest first.

## [0.1.1] (17/12/2026)
Go-to-definition, references and hover now work when the workspace contains several market repos (e.g. a `Silverfin/` folder with `be_market/` and `nl_market/` inside). The language server finds the market repo from the file you're editing instead of from the folder you opened, and a shared part uses the last template you opened in its own market repo as its context.

## [0.1.0] (10/12/2025)
First release: go-to-definition, go-to-references and translation hover for Silverfin Liquid templates, including shared parts and text parts.
