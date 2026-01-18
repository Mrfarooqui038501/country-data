import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const CountryCard = ({ country }) => {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/country/${country.cca3}`)}
      sx={{
        cursor: "pointer",
        transition: "transform 0.2s ease",
        "&:hover": { transform: "scale(1.05)" },
      }}
    >
      <CardMedia
        component="img"
        height="160"
        image={country.flags.svg}
        alt={country.name.common}
        sx={{
          objectFit: "cover",
        }}
      />

      <CardContent>
        <Typography variant="h6" fontWeight={800} gutterBottom>
          {country.name.common}
        </Typography>

        <Typography variant="body2">
          <b>Population:</b> {country.population.toLocaleString()}
        </Typography>

        <Typography variant="body2">
          <b>Region:</b> {country.region}
        </Typography>

        <Typography variant="body2">
          <b>Capital:</b> {country.capital?.[0]}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CountryCard;
