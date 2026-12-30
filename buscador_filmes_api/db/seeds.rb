require 'csv'

csv_path = Rails.root.join('db', 'movies.csv')

unless File.exist?(csv_path)
  puts "Erro: O arquivo movies.csv não foi encontrado em db/"
  exit
end

puts "Limpando registros antigos (sem callbacks, via SQL direto)..."
Movie.delete_all

puts "Lendo CSV..."
csv_text = File.read(csv_path)
csv = CSV.parse(csv_text, headers: true, encoding: 'UTF-8')

movies_attrs = []
csv.each do |row|
  year = row['release_date'].present? ? row['release_date'].slice(0, 4).to_i : nil

  movies_attrs << {
    title:        row['title'],
    genre:        row['genres'],
    release_year: year,
    description:  row['overview'],
    rating:       row['vote_average'],
    tmdb_id:      row['id'],
    created_at:   Time.current,
    updated_at:   Time.current
  }
end

puts "Inserindo #{movies_attrs.size} filmes em uma única operação..."
Movie.insert_all(movies_attrs)

puts "Sucesso! Total de filmes cadastrados: #{Movie.count}"
