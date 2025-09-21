import { AcUnit, Cloud, Thunderstorm, WbSunny } from "@mui/icons-material";
import { Card, CardContent, Typography, Box, Grid } from "@mui/material";
export default function CurrentWaether({ data }) {
  const {
    city,
    temp,
    Description,
    icon,
    minTemp,
    maxTemp,
    humidity,
    windSpeed,
  } = data;
  const renderItem = () => {
    switch (icon) {
      case "Clear":
        return <WbSunny />;
      case "Snow":
        return <AcUnit />;
      case "Clouds":
        return <Cloud />;
      case "Thunderstorm":
        return <Thunderstorm />;
      default:
        return <Cloud />;
    }
  };

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 600,
        margin: "auto",
        // position: "absolute",
        left: "50%",
        transform: "translateX(-50)",
        top: "50%",
      }}
    >
      <CardContent>
        <Typography variant="h5" component="div" align="center">
          {city}
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 2,
          }}
        >
          <Typography variant="h4" component="span">
            {temp}
          </Typography>
          <Box sx={{ marginLeft: 2 }}> {renderItem()} </Box>
        </Box>

        <Typography variant="body1" align="center">
          {Description}
        </Typography>

        <Grid
          container
          spacing={2}
          justifyContent="center"
          sx={{ marginTop: 2 }}
        >
          <Grid item>
            <Typography variant="body2">Min: {minTemp} </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2">Max : {maxTemp} </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2">Humity :{humidity}% </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2">wind : {windSpeed}</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
