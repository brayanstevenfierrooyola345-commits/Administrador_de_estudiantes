CREATE TABLE `Estudiantes`(
    `id_estudiante` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(255) NOT NULL,
    `documento` VARCHAR(255) NOT NULL,
    `correo` VARCHAR(255) NOT NULL,
    `id_curso` INT NOT NULL,
    `fecha_registro` DATETIME NOT NULL
);
CREATE TABLE `Cursos`(
    `id_curso` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `nombre_curso` VARCHAR(255) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `estado` BOOLEAN NOT NULL
);
CREATE TABLE `Calificaciones`(
    `id_calificacion` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `id_estudiante` INT NOT NULL,
    `nota_1` DECIMAL(8, 2) NOT NULL,
    `nota_2` DECIMAL(8, 2) NOT NULL,
    `nota_3` DECIMAL(8, 2) NOT NULL,
    `promedio` DECIMAL(8, 2) NOT NULL,
    `fecha_registro` DATETIME NOT NULL
);
ALTER TABLE
    `Cursos` ADD CONSTRAINT `cursos_id_curso_foreign` FOREIGN KEY(`id_curso`) REFERENCES `Estudiantes`(`id_curso`);
ALTER TABLE
    `Estudiantes` ADD CONSTRAINT `estudiantes_id_estudiante_foreign` FOREIGN KEY(`id_estudiante`) REFERENCES `Calificaciones`(`id_estudiante`);