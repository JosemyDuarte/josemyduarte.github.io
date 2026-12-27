# frozen_string_literal: true

source "https://rubygems.org"

# The deploy's Ruby version. Dependabot reads it to choose gems, and `bundle install` and
# `bundle update` refuse any other version.
ruby "~> 3.4.0"

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]
  
gemspec

# Ruby 3.4 no longer ships bigdecimal with its standard library, but Liquid 4 loads it without
# declaring it.
gem "bigdecimal"

