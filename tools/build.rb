require "bundler/setup"
require "github-pages"   # registers GitHub Pages config overrides (same as the Pages builder)
require "jekyll"
src, dst = ARGV
Jekyll::Commands::Build.process("source" => src, "destination" => dst, "quiet" => false)
