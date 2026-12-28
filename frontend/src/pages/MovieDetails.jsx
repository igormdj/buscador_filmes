import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Star, Film } from 'lucide-react';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await api.get(`/movies/${id}`);
        setMovie(response.data);
      } catch (error) {
        console.error('Erro ao buscar detalhes do filme:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <p className="details-status">A carregar detalhes...</p>;
  if (!movie) return <p className="details-status">Filme não encontrado.</p>;

  return (
    <div className="details-page">
      <button
        type="button"
        className="details-back"
        onClick={() => navigate('/')}
      >
        <ArrowLeft size={18} /> Voltar ao Catálogo
      </button>

      <div className="details-card">
        {movie.poster_url && movie.poster_url !== 'N/A' ? (
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="details-poster"
          />
        ) : (
          <div className="details-poster-empty">
            <Film size={50} color="#555" />
          </div>
        )}

        <div className="details-info">
          <h1 className="details-title">{movie.title}</h1>
          <p className="details-meta">
            <strong>Ano de Lançamento:</strong> {movie.release_year || 'N/A'}
          </p>
          <p className="details-meta">
            <strong>Gênero:</strong> {movie.genre || 'N/A'}
          </p>

          {movie.rating && (
            <p className="details-rating">
              <Star size={18} fill="#f3ce13" />{' '}
              <strong>Nota:</strong> {movie.rating} / 10
            </p>
          )}

          <div className="details-synopsis">
            <h3>Sinopse</h3>
            <p>
              {movie.description || 'Nenhuma sinopse disponível para este filme.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
