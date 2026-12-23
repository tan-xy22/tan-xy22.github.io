require 'erb'
require 'yaml'
require 'cgi'
require 'date'
require 'fileutils'

def h(value)
  CGI.escapeHTML(value.to_s)
end

def load_data(name)
  YAML.safe_load(File.read("data/#{name}.yml"))
end

def url(path)
  h(path.match?(%r{\Ahttps?://}) ? path : @root + path)
end

def render(name)
  ERB.new(File.read("templates/#{name}.erb")).result(binding)
end

def page(path, title, section, template)
  @title, @section = title, section
  @root = path.empty? ? './' : '../' * path.split('/').size
  @body = render(template)
  directory = File.join('_site', path)
  FileUtils.mkdir_p(directory)
  File.write(File.join(directory, 'index.html'), render('layout'))
end

@profile, @news, @papers, @cv, @workshops = %w[about news papers cv workshops].map { |name| load_data(name) }
FileUtils.rm_rf('_site')
FileUtils.mkdir_p('_site')
FileUtils.cp_r('assets', '_site')
page('', 'About', 'About', 'about')
@papers.each do |paper|
  @paper = paper
  raise 'Invalid paper slug' unless paper.fetch('slug').match?(/\A[a-z0-9]+(?:-[a-z0-9]+)*\z/)
  raise 'Invalid paper year' unless paper.fetch('year').to_s.match?(/\A\d{4}\z/)
  raise 'Invalid paper status' unless [nil, 'accepted', 'published'].include?(paper['status'])
  page("papers/#{paper['slug']}", paper.fetch('title'), 'Papers', 'paper')
end
page('papers', 'Papers', 'Papers', 'papers')
page('cv', 'CV', 'CV', 'cv')
page('workshops', 'Workshops & Conferences', 'Workshops & Conferences', 'workshops')
