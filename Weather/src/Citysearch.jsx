import { TextField, Button, Box, Grid } from "@mui/material";
import { useState } from "react";

export default function CitySearch({ onSearch, OnGitLocation }) {
  const [city, setCity] = useState("");
  const handleSearch = () => {
    if (city) {
      onSearch(city);
    }
  };
  const getLocationByIp = async () => {
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();
      const { latitude, longitude } = data;
      OnGitLocation(latitude, longitude);
    } catch (error) {
      alert(" لم يتم تحديد الموقع");
    }
  };
  return (
    <Box
      sx={{
        width: "100%",
        textAlign: "center",
        marginBottom: 3,
        // position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translateX(-50)",
      }}
    >
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} sm={8} md={6}>
          <TextField
            label="ادخل اسم المدينة"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{ marginBottom: 2 }}
          />
        </Grid>

        <Grid item style={{ marginTop: "10px" }}>
          <Button variant="contained" color="primary" onClick={handleSearch}>
            بحث
          </Button>
        </Grid>
        <Grid item style={{ marginTop: "10px" }}>
          <Button
            variant="outlined"
            color="secondary"
            onClick={getLocationByIp}
          >
            تحديد الموقع
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
