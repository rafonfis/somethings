from django.core.exceptions import ValidationError
from django.db import models

class Album(models.Model):
    titulo = models.CharField(max_length=100)
    artista = models.CharField(max_length=100)
    ano = models.IntegerField()
    avaliacao = models.FloatField()

    def clean(self):
        if self.ano is not None and (self.ano < 1900 or self.ano > 2026):
            raise ValidationError({"ano": "O ano deve ser entre 1900 e 2026."})

        if self.avaliacao is not None and (self.avaliacao < 0 or self.avaliacao > 10):
            raise ValidationError({"avaliacao": "A avaliação deve ser entre 0 e 10."})

    def __str__(self):
        return self.titulo

